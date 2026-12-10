import { useRef,useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation,useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useCloudTable } from '@/hooks/useCloud';
import { rpc } from '@/lib/api';
import { formatDate } from '@/constants/care';
import type { Broadcast } from '@/types/workflows';
interface Values {title:string;message:string;}
export default function BroadcastComposer() {
 const request=useRef(crypto.randomUUID()),cache=useQueryClient(),[preview,setPreview]=useState<Values|null>(null),{register,handleSubmit,reset}=useForm<Values>(),history=useCloudTable<Broadcast>('care_broadcasts');
 const publish=useMutation<{recipients:number},Error,Values>({mutationFn:v=>rpc('care_publish_broadcast',{p_request:request.current,p_title:v.title,p_message:v.message}),onSuccess:result=>{request.current=crypto.randomUUID();reset();setPreview(null);void cache.invalidateQueries({queryKey:['care']});toast.success(`Published to ${result.recipients} eligible in-app inboxes. No external delivery claimed.`);},onError:e=>toast.error(e.message)});
 return <section className="panel mb-6"><h2>Broadcast notification — all user roles</h2><p className="subtle">Publishes to registered mothers, doctors and administrators, including pending accounts; suspended accounts are excluded. In-app only.</p><form onSubmit={handleSubmit(setPreview)}><label htmlFor="broadcast-title">Notification title</label><input id="broadcast-title" maxLength={120} required {...register('title',{required:true,validate:v=>!!v.trim()})}/><label className="mt-4" htmlFor="broadcast-message">Notification message</label><textarea id="broadcast-message" required maxLength={2000} {...register('message',{required:true,validate:v=>!!v.trim()})}/><button className="btn btn-secondary mt-4" type="submit">Preview broadcast</button></form>{preview&&<div className="notice mt-4"><strong>{preview.title}</strong><p className="whitespace-pre-wrap">{preview.message}</p><p>This will be broadcast to ALL eligible registered user roles. Publisher and publication time are recorded; each inbox receives one copy.</p><div className="controls"><button disabled={publish.isPending} onClick={()=>{if(confirm('Confirm publication to ALL eligible mothers, doctors and administrators?'))publish.mutate(preview);}}>{publish.isPending?'Publishing…':'Confirm & publish to all roles'}</button><button onClick={()=>setPreview(null)}>Cancel</button></div></div>}<h3 className="mt-6">Publication history</h3>{history.error?<p className="notice">Publication history unavailable.</p>:history.data?.map(b=><div className="action-row" key={b.id}><div><strong>{b.title}</strong><p className="mb-0 subtle">{formatDate(b.created_at)} · {b.status}</p></div></div>)}</section>;
}

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useCloudTable,useDirectory } from '@/hooks/useCloud';
import type { Assignment,Account } from '@/types/care';
import CareChat from '@/components/features/CareChat';
interface Props {assignmentId?:string;}
export default function CareChatLauncher({assignmentId}:Props) {
 const {account}=useAuth(),directory=useDirectory(),[recipient,setRecipient]=useState('');
 const assignments=useCloudTable<Assignment>('care_assignments');
 const active=assignmentId??(account?.role==='mom'?assignments.data?.find(a=>a.active&&a.mother_id===account.id)?.id:undefined);
 if(!account)return null;
 return <>{account.role==='admin'&&<section className="panel mt-6"><h2>Start an administrator conversation</h2><label htmlFor="admin-chat-recipient">Intended mother or doctor</label><select id="admin-chat-recipient" value={recipient} onChange={e=>setRecipient(e.target.value)}><option value="">Select recipient</option>{((directory.data??[]) as Account[]).filter(a=>['mom','doctor'].includes(a.role)&&a.status==='approved').map(a=><option key={a.id} value={a.id}>{a.full_name} · {a.role}</option>)}</select><p className="subtle mt-3 mb-0">Administrator conversations are separate from private mother–doctor chats.</p></section>}<CareChat key={`${active??''}:${recipient}`} assignmentId={active} recipientId={recipient||undefined}/></>;
}

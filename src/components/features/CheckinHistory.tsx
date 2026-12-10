import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { rpc } from '@/lib/api';
import { formatDate } from '@/constants/care';
import type { SymptomCheckin } from '@/types/workflows';
interface Props {patientId:string;}
export default function CheckinHistory({patientId}:Props) {
 const {user}=useAuth(),[offset,setOffset]=useState(0);
 const query=useQuery<SymptomCheckin[]>({queryKey:['care',user?.id,'checkins',patientId,offset],queryFn:()=>rpc('care_checkins_list',{p_patient:patientId,p_offset:offset}),enabled:!!user,refetchInterval:10000,retry:false});
 return <section className="panel"><h2>Daily Symptom Check-ins</h2><p className="subtle">Actual submitted answers, newest first. These are self-reported, not diagnoses.</p>{query.isLoading?<div className="skeleton"/>:query.error?<div role="alert" className="notice">Could not load authorized check-ins. <button className="btn btn-secondary" onClick={()=>void query.refetch()}>Retry</button></div>:<>{!query.data?.length&&<p>No daily symptom check-ins recorded for this period.</p>}{query.data?.map(checkin=><details key={checkin.id} className="border-b py-4"><summary className="cursor-pointer min-h-11 font-semibold">{formatDate(checkin.created_at)} · {checkin.pregnancy_week?`Week ${checkin.pregnancy_week}`:'Pregnancy week not supplied'} {checkin.care_prompt&&<span className="chip ml-2">Care-contact advice displayed</span>}</summary>{checkin.responses.map(answer=><div className="mt-4" key={answer.question_id}><strong>{answer.question}</strong><p className="mb-0">{answer.answer==='present'?'Yes — present / changed':answer.answer==='absent'?'No — not present':'Not applicable'}{answer.severity?` · ${answer.severity}`:''}</p>{answer.note&&<p className="subtle whitespace-pre-wrap">Note: {answer.note}</p>}</div>)}</details>)}<div className="controls mt-4"><button disabled={offset===0} onClick={()=>setOffset(Math.max(0,offset-50))}>Newer entries</button><button disabled={(query.data?.length??0)<50} onClick={()=>setOffset(offset+50)}>Older entries</button></div></>}</section>;
}

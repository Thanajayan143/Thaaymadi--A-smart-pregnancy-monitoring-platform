import { useRef,useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery,useMutation,useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { supabase,rpc,safeError } from '@/lib/api';
import CareSafetyNote from '@/components/features/CareSafetyNote';
import CheckinHistory from '@/components/features/CheckinHistory';
import SymptomQuestionField,{type CheckinValues} from '@/components/forms/SymptomQuestionField';
import type { SymptomQuestion } from '@/types/workflows';
export default function DailyCheckin() {
 const {account}=useAuth(),cache=useQueryClient(),request=useRef(crypto.randomUUID()),[submittedPrompt,setSubmittedPrompt]=useState(false);
 const {register,handleSubmit,watch,reset}=useForm<CheckinValues>({defaultValues:{answers:{}}});
 const questions=useQuery<SymptomQuestion[]>({queryKey:['care','symptom-questions'],queryFn:async()=>{const {data,error}=await supabase.from('care_symptom_questions').select('*').order('ordinal');if(error)throw new Error(safeError(error));return data as SymptomQuestion[];},enabled:!!account});
 const answers=watch('answers'),urgent=questions.data?.some(q=>answers[q.id]?.answer==='present'&&(q.prompt_care||(['headache','pain'].includes(q.id)&&['severe','persistent'].includes(answers[q.id]?.severity))));
 const save=useMutation({mutationFn:async(values:CheckinValues)=>{const rows=Object.entries(values.answers).filter(([,a])=>a.answer).map(([id,a])=>({question_id:id,...a}));if(!rows.length)throw new Error('Select at least one answer. You may skip non-applicable questions.');return rpc('care_submit_checkin',{p_request:request.current,p_responses:rows});},onSuccess:()=>{setSubmittedPrompt(!!urgent);request.current=crypto.randomUUID();reset({answers:{}});void cache.invalidateQueries({queryKey:['care']});toast.success('Your actual answers were saved and are available to your assigned doctor.');},onError:(error:Error)=>toast.error(error.message)});
 if(account?.role!=='mom')return <div className="notice">Sign in as a mother to record a private check-in.</div>;
 return <><div className="page-heading"><div><div className="eyebrow">YOUR ACTUAL SYMPTOMS</div><h1>Daily Symptom Check-in</h1><p className="subtle">Answer applicable questions only. Each submission is saved separately.</p></div></div><CareSafetyNote urgent={urgent||submittedPrompt}/>{questions.isLoading?<div className="skeleton"/>:questions.error?<div className="notice">Questions could not load. <button className="btn btn-secondary" onClick={()=>void questions.refetch()}>Retry</button></div>:<form onSubmit={handleSubmit(v=>save.mutate(v))}>{questions.data?.map(q=><SymptomQuestionField key={q.id} question={q} register={register} answer={answers[q.id]?.answer}/>)}<button className="btn mb-6" disabled={save.isPending}>{save.isPending?'Saving answers…':'Submit check-in'}</button></form>}<CheckinHistory patientId={account.id}/></>;
}

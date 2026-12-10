import { pregnancyWeekGuide } from '@/constants/pregnancyGuide';
import { medicationSchema } from '@/lib/medicationValidation';
import { PDF_BANNER_URL } from '@/constants/care';
import { supabase,rpc } from '@/lib/api';
export function runWorkflowChecks() {
 const guides=Array.from({length:40},(_,i)=>pregnancyWeekGuide(i+1));
 const results=[{name:'All 40 weeks have development, nutrition, activity, rest and symptoms',passed:guides.every(g=>[g.development,g.nutrition,g.activity,g.rest,g.symptoms].every(Boolean))},{name:'Empty prescription is rejected; no default regimen',passed:!medicationSchema.safeParse({}).success},{name:'Original PDF banner reference unchanged',passed:PDF_BANNER_URL==='https://cdn-ai.onspace.ai/onspace/project/uploads/ZqokmK9iPJEQzBVWkJs8qD/file_0000000045b88211b02107c27239520f.png'}];
 if(results.some(r=>!r.passed))throw new Error('A workflow regression check failed.');return results;
}
// Run as an authenticated mother/doctor with a verified *unassigned other patient* fixture.
// These checks do not insert, update or delete patient content.
export async function checkDeniedPatientAccess(otherPatientId:string) {
 const {data,error}=await supabase.from('care_symptom_checkins').select('id').eq('user_id',otherPatientId);
 if(!error&&data?.length)throw new Error('RLS exposed another patient’s symptom answers.');
 let denied=false;await rpc('care_patient_context',{p_patient:otherPatientId}).catch(()=>{denied=true;});
 if(!denied)throw new Error('The unassigned patient context was accessible.');
 return [{name:'Unassigned patient context denied',passed:true},{name:'Other patient symptom rows not exposed',passed:true}];
}

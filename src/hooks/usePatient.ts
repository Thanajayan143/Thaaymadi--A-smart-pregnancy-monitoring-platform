import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { rpc } from '@/lib/api';
import type { PatientContext } from '@/types/workflows';
export function usePatient(patientId:string|undefined) {
 const {user}=useAuth();
 return useQuery<PatientContext>({queryKey:['care',user?.id,'patient-context',patientId],queryFn:()=>rpc('care_patient_context',{p_patient:patientId}),enabled:!!user&&!!patientId,refetchInterval:10000,refetchOnWindowFocus:true,retry:false});
}

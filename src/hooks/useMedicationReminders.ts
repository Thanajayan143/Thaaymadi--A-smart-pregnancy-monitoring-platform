import { useEffect,useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { rpc } from '@/lib/api';
import type { MedicationBundle } from '@/types/workflows';
export function useMedicationReminders() {
 const {account}=useAuth(),seen=useRef(new Set<string>());
 const query=useQuery<MedicationBundle>({queryKey:['care',account?.id,'medication-reminders'],queryFn:()=>rpc('care_med_bundle',{p_patient:account?.id}),enabled:account?.role==='mom'&&account.status==='approved',refetchInterval:15000,refetchOnWindowFocus:true,retry:false});
 useEffect(()=>{seen.current.clear();},[account?.id]);
 useEffect(()=>{const data=query.data;if(!data)return;data.events.forEach(event=>{if(seen.current.has(event.id))return;seen.current.add(event.id);const age=Date.parse(data.server_now)-Date.parse(event.due_at),schedule=data.schedules.find(s=>s.id===event.schedule_id);if(age<90000&&!event.outcome&&schedule?.status==='active'&&schedule.assignment_active&&schedule.version===event.schedule_version){toast.info('A clinician-scheduled medication reminder is due. Open your private schedule.');if('Notification' in window&&Notification.permission==='granted')new Notification('Scheduled reminder',{body:'Open your private medication schedule for details.',tag:event.id});}});},[query.data]);
}

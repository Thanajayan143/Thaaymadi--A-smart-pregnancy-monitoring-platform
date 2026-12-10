import { Link } from 'react-router-dom';
import { useCloudTable,useDirectory } from '@/hooks/useCloud';
import { useAuth } from '@/hooks/useAuth';
import type { Assignment,Account } from '@/types/care';
interface Props {monitoring?:boolean;}
export default function AssignedPatients({monitoring=false}:Props) {
 const {account}=useAuth(),assignments=useCloudTable<Assignment>('care_assignments',{active:true,doctor_id:account?.id??''}),directory=useDirectory(),patients=(directory.data??[]) as Account[];
 return <section className="panel"><h2>{monitoring?'Select a patient to monitor':'Your assigned patients'}</h2><p className="subtle">Only current accepted care assignments appear. Select a patient to open their dedicated {monitoring?'monitoring view':'profile'}.</p>{assignments.isLoading?<div className="skeleton"/>:assignments.error||directory.error?<div className="notice">Patients could not load. <button className="btn btn-secondary" onClick={()=>{void assignments.refetch();void directory.refetch();}}>Retry</button></div>:<>{!assignments.data?.length&&<div className="empty">No currently assigned patients.</div>}{assignments.data?.map(a=><Link className="action-row" key={a.id} to={`/app/doctor/patients/${a.mother_id}${monitoring?'?tab=monitoring':''}`}><div><strong>{patients.find(p=>p.id===a.mother_id)?.full_name??'Assigned mother'}</strong><p className="subtle mb-0">Accepted care assignment</p></div><span className="btn btn-secondary">Open {monitoring?'monitoring':'profile'}</span></Link>)}</>}</section>;
}

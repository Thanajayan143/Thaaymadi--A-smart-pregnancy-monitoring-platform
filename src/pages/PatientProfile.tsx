import { useParams,useSearchParams,Link } from 'react-router-dom';
import { usePatient } from '@/hooks/usePatient';
import { useCloudTable,useRefreshCloud } from '@/hooks/useCloud';
import type { MedicalDocument } from '@/types/care';
import CheckinHistory from '@/components/features/CheckinHistory';
import CareChat from '@/components/features/CareChat';
import DocumentList from '@/components/features/DocumentList';
import PatientAppointments from '@/components/features/PatientAppointments';
import MedicationPanel from '@/components/features/MedicationPanel';
export default function PatientProfile() {
 const {patientId}=useParams(),context=usePatient(patientId),[search,setSearch]=useSearchParams(),refresh=useRefreshCloud();
 const documents=useCloudTable<MedicalDocument>('care_documents',{user_id:patientId??''},!!context.data&&!context.error),tab=search.get('tab')??'appointments';
 if(context.isLoading)return <div className="skeleton"/>;
 if(context.error||!context.data)return <div role="alert" className="notice">This patient is unavailable or is no longer assigned to you. No patient content is displayed. <Link className="btn btn-secondary" to="/app/doctor/team">Return to Care Team</Link></div>;
 const {patient,assignment,monitoring}=context.data;
 return <><div className="page-heading"><div><div className="eyebrow">CURRENT ASSIGNED PATIENT</div><h1>{patient.full_name}</h1><p className="subtle">Private patient profile · Access is checked by the server on every request.</p></div></div><nav className="controls mb-6" aria-label="Patient sections">{['appointments','records','chat','symptoms','medications','monitoring'].map(key=><button aria-pressed={tab===key} key={key} className={tab===key?'!bg-secondary':''} onClick={()=>setSearch({tab:key})}>{key[0].toUpperCase()+key.slice(1)}</button>)}</nav>{tab==='appointments'&&<PatientAppointments patientId={patient.id}/>} {tab==='records'&&(documents.isLoading?<div className="skeleton"/>:documents.error?<div className="notice">Could not load permitted records.</div>:<><Link className="btn btn-secondary" to={`/app/doctor/records?patient=${patient.id}`}>Open patient report & PDF</Link><DocumentList documents={documents.data??[]} onDone={refresh}/></>)}{tab==='chat'&&assignment&&<CareChat key={assignment.id} assignmentId={assignment.id}/>} {tab==='symptoms'&&<CheckinHistory patientId={patient.id}/>} {tab==='medications'&&<MedicationPanel patientId={patient.id}/>} {tab==='monitoring'&&<section className="panel"><h2>Patient-specific Live Monitoring</h2><span className="chip">Data source: unavailable</span><p className="mt-4">{monitoring.message}</p><p className="subtle">No actual patient readings or device timestamps are available. Global demo values are intentionally not shown as this patient's measurements.</p></section>}</>;
}

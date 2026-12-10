import { useAuth } from '@/hooks/useAuth';
import MedicationPanel from '@/components/features/MedicationPanel';
export default function Medications() {
 const {account}=useAuth();
 return account?.role==='mom'?<MedicationPanel patientId={account.id}/>:<div className="notice">Sign in as a mother to view your doctor-assigned schedule.</div>;
}

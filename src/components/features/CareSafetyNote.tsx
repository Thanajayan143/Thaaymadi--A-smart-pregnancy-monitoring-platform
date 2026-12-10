import { AlertTriangle } from 'lucide-react';
interface Props { urgent?:boolean; }
export default function CareSafetyNote({urgent=false}:Props) {
 return <div role={urgent?'alert':'note'} className={`notice flex gap-3 my-4 ${urgent?'!bg-destructive !text-destructive-foreground':''}`}><AlertTriangle className="shrink-0 mt-1" size={20}/><div><strong>{urgent?'Contact your maternity care team promptly.':'Recording symptoms is not a diagnosis.'}</strong><p className="mb-0 mt-2">For bleeding, fluid leakage, severe or persistent pain, severe headache or vision changes, breathing difficulty, chest discomfort, fever, or a change in your baby's usual movements, contact your maternity care team promptly or seek urgent care as appropriate. For reduced or changed movements, call your maternity unit immediately. Do not wait for the next check-in or a chat reply. In immediate danger, call local emergency services (112 in India).</p></div></div>;
}

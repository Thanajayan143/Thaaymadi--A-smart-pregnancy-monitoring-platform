import { Activity } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useLocation } from 'react-router-dom';
import AssignedPatients from '@/components/features/AssignedPatients';
import { METRICS } from '@/constants/care';
import { useSimulation } from '@/hooks/useSimulation';
import MetricCard from '@/components/features/MetricCard';
import TrendChart from '@/components/features/TrendChart';
import MonitoringControls from '@/components/features/MonitoringControls';
export default function LiveMonitoring(){const state=useSimulation(),{account}=useAuth(),location=useLocation();if(account?.role==='doctor'&&!location.pathname.startsWith('/demo'))return <><div className="page-heading"><div><div className="eyebrow">ASSIGNMENT-PROTECTED PATIENT VIEW</div><h1>Live Monitoring</h1><p className="subtle">Select one of your assigned patients. Real readings are displayed only when available; demo values are never substituted.</p></div></div><AssignedPatients monitoring/></>;return <><div className="page-heading"><div><div className="eyebrow">SIMULATED DEMO DATA</div><h1>Live Monitoring</h1><p className="subtle">Seven signals. One synchronized, illustrative demo stream.</p></div><span className="chip"><Activity size={14}/>Shared demo source</span></div><MonitoringControls/><div className="grid-cards">{METRICS.map(metric=><MetricCard metricKey={metric.key} state={state} key={metric.key}/>)}</div><div className="mt-6"><TrendChart/></div><div className="notice mt-6">These are synthetic samples, including the baby activity indicator. They do not reflect any mother or baby. No physical device is connected, and no clinical alerts are generated. All participating dashboards use the same cloud-controlled demo clock; a local pause freezes only this browser’s view.</div></>;}

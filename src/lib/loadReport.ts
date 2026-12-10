import { rpc } from '@/lib/api';
import { captureReport } from '@/lib/report';
import { demoStore } from '@/lib/simulation';
import type { DemoSnapshot,ReportSnapshot } from '@/types/care';
import type { ReportBundle } from '@/types/workflows';
export async function loadReport(patientId:string,from:string|null,to:string|null,frozenDemo?:DemoSnapshot):Promise<ReportSnapshot> {
 // Capture the current central stream before waiting for the fresh, uncached database read.
 const demo=structuredClone(frozenDemo??demoStore.capture());
 const bundle=await rpc('care_report_bundle',{p_patient:patientId,p_from:from,p_to:to}) as ReportBundle;
 const period=`${from??'Complete saved history (since registration)'} through ${to??bundle.fetched_at.slice(0,10)} — UTC dates`;
 return {...captureReport(bundle.patient,bundle.details,bundle.documents,period),demo,generatedAt:bundle.fetched_at,checkins:bundle.checkins,symptomsFetchedAt:bundle.fetched_at,reportFrom:from,reportTo:to};
}
export const waitForReportRender=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));

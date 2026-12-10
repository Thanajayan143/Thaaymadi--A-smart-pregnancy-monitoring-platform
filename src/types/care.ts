import type { SymptomCheckin } from '@/types/workflows';
export type Role = 'mom' | 'doctor' | 'admin';
export interface Account { id:string;full_name:string;email?:string;role:Role;status:'approved'|'pending'|'suspended';specialty?:string;created_at:string; }
export interface CareDetails { user_id:string;due_date:string|null;phone:string|null;discovery_consent:boolean;admin_records_consent?:boolean; }
export interface Assignment { id:string;mother_id:string;doctor_id:string;active:boolean;assigned_at:string;reason:string; }
export interface Invitation { id:string;mother_id:string;doctor_id:string;status:string;message:string;created_at:string; }
export interface Appointment { id:string;mother_id:string;doctor_id:string;slot:string;kind:string;reason:string;status:string;created_at:string; }
export interface MedicalDocument { id:string;user_id:string;file_name:string;path:string;category:string;visit_date:string;note:string;review_note:string;reviewed_at:string;created_at:string; }
export interface Notification { id:string;title:string;message?:string;broadcast_id?:string;read_at:string|null;created_at:string; }
export interface AuditEvent { id:string;actor_id:string;action:string;target_id:string;created_at:string; }
export type MetricKey = 'pulse'|'bp'|'temperature'|'glucose'|'respiratory'|'oxygen'|'baby';
export interface Reading { key:MetricKey;value:string;numeric:number;timestamp:string; }
export interface DemoSettings { id:number;status:'running'|'paused'|'stopped';started_at:string;paused_tick:number;interval_seconds:number;version:number;server_now:string;thresholds:Record<MetricKey,[number,number]>; }
export interface DemoSnapshot { source:'SIMULATED DEMO DATA';status:string;timestamp:string;tick:number;readings:Reading[];history:Reading[][];thresholds:Record<MetricKey,[number,number]>; }
export interface ReportSnapshot { source:'SIMULATED DEMO DATA';reference:string;generatedAt:string;patient: { id:string;name:string;dueDate:string|null;phone:string|null;synthetic:boolean };demo:DemoSnapshot;documents:MedicalDocument[];period:string;checkins?:SymptomCheckin[];symptomsFetchedAt?:string;reportFrom?:string|null;reportTo?:string|null; }
export interface SavedReport { id:string;user_id:string;generated_at:string;snapshot:ReportSnapshot; }

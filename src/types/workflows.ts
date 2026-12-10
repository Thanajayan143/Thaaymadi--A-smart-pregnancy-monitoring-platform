import type { Account, CareDetails, Assignment, MedicalDocument } from '@/types/care';
export interface SymptomQuestion { id:string;question:string;movement_only:boolean;prompt_care:boolean;ordinal:number; }
export interface SymptomAnswer { question_id:string;question:string;answer:'present'|'absent'|'not_applicable';severity?:string|null;note?:string|null; }
export interface SymptomCheckin { id:string;user_id:string;responses:SymptomAnswer[];pregnancy_week:number|null;care_prompt:boolean;created_at:string; }
export interface PatientContext { patient:Account;details:CareDetails|null;assignment:Assignment|null;monitoring:{source:string;readings:unknown[];message:string}; }
export interface ReportBundle { patient:Account;details:CareDetails|null;documents:MedicalDocument[];checkins:SymptomCheckin[];fetched_at:string; }
export interface ChatThread { id:string;assignment_id:string|null;label:string;can_send:boolean;unread:number; }
export interface ChatMessage { id:string;sender_id:string;body:string;read_at:string|null;created_at:string; }
export interface MedicationSchedule { id:string;user_id:string;doctor_id:string;item:string;dose:string;unit:string;times:string[];every_days:number;timezone:string;start_date:string;end_date:string;instructions:string;status:'active'|'paused'|'discontinued';version:number;next_due_at:string|null;assignment_active:boolean;created_at:string;updated_at:string; }
export interface MedicationEvent { id:string;schedule_id:string;schedule_version:number;due_at:string;outcome:'taken'|'skipped'|'not_sure'|null;action_at:string|null; }
export interface MedicationBundle { schedules:MedicationSchedule[];events:MedicationEvent[];server_now:string; }
export interface MedicationValues { item:string;dose:string;unit:string;times:string;every_days:number;timezone:string;start_date:string;end_date:string;instructions:string;status:'active'|'paused'|'discontinued';confirmed:boolean; }
export interface Broadcast { id:string;title:string;message:string;publisher_id:string;status:string;created_at:string; }
export interface AdminDocument extends MedicalDocument { patient_name:string; }
export interface AdminRecordsIndex { permissions:{can_view:boolean;can_download:boolean;can_export:boolean}|null;documents:AdminDocument[]; }

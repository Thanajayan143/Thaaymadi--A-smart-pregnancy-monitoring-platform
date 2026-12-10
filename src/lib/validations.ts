import { z } from 'zod';
export const loginSchema = z.object({email:z.string().trim().email('Enter a valid email address.'),password:z.string().min(6,'Use at least 6 characters.')});
export const registrationSchema = loginSchema.extend({full_name:z.string().trim().min(2,'Enter your full name.'),specialty:z.string().optional(),due_date:z.string().optional(),phone:z.string().optional(),consent:z.boolean().default(false)});
export const otpSchema=z.object({code:z.string().regex(/^\d{4}$/,'Enter the 4-digit email code.')});
export const appointmentSchema = z.object({doctor:z.string().uuid('Select your assigned doctor.'),slot:z.string().min(1,'Select a future time.'),kind:z.string(),reason:z.string().max(300).default('')});
export const uploadSchema = z.object({category:z.string().min(1),visit_date:z.string().min(1,'Select the report date.'),note:z.string().max(500).default('')});
export const profileSchema = z.object({full_name:z.string().trim().min(2),due_date:z.string().optional(),phone:z.string().optional(),consent:z.boolean()});

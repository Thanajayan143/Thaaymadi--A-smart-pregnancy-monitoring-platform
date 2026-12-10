import { createClient } from '@supabase/supabase-js';
import { toast } from 'sonner';
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY, {auth:{persistSession:true,autoRefreshToken:true,flowType:'pkce',detectSessionInUrl:true}});
export function safeError(error:unknown):string {
 const e = error as {code?:string;message?:string};
 if(e.code==='23505') return 'This request or time slot already exists. Refresh and choose another.';
 if(e.message?.includes('Invalid login')) return 'The email or password is incorrect.';
 if(e.message?.includes('rate limit')) return 'Too many attempts. Please wait before trying again.';
 if(e.message?.includes('expired') || e.message?.includes('invalid')) return 'The code or session is invalid or expired. Please try again.';
 if(e.message?.includes('Not authorized') || e.code==='42501') return 'You do not have permission for this action.';
 return 'The operation could not be completed. Check your connection and try again.';
}
export async function rpc(name:string,params:Record<string,unknown> = {}) {
 const {data,error}=await supabase.rpc(name,params); if(error) throw new Error(safeError(error)); return data;
}
export function act(operation:Promise<unknown>,message:string,onDone?:()=>void) {
 return operation.then(()=>{toast.success(message);onDone?.();}).catch((error:Error)=>toast.error(error.message));
}

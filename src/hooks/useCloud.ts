import { useQuery,useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { supabase,safeError,rpc } from '@/lib/api';
export function useCloudTable<T>(table:string,filters:Record<string,string|boolean>={},enabled=true){
 const {user}=useAuth();return useQuery({queryKey:['care',user?.id,table,filters],queryFn:async()=>{let query=supabase.from(table).select('*').order('created_at',{ascending:false});if(table==='care_details')query=supabase.from(table).select('*').order('updated_at',{ascending:false});if(table==='care_assignments')query=supabase.from(table).select('*').order('assigned_at',{ascending:false});if(table==='care_demo_reports')query=supabase.from(table).select('*').order('generated_at',{ascending:false});Object.entries(filters).forEach(([key,value])=>{query=query.eq(key,value);});const {data,error}=await query.limit(200);if(error)throw new Error(safeError(error));return data as unknown as T[];},enabled:enabled&&!!user,refetchInterval:10000,refetchOnWindowFocus:true});
}
export function useDirectory(){const {user}=useAuth();return useQuery({queryKey:['care',user?.id,'directory'],queryFn:()=>rpc('care_directory'),enabled:!!user,refetchInterval:10000});}
export function useRefreshCloud(){const client=useQueryClient();return()=>{void client.invalidateQueries({queryKey:['care']});};}

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';
Deno.serve(async(req:Request)=>{
 if(req.method==='OPTIONS')return new Response(null,{headers:corsHeaders});
 const fail=(message:string,status:number)=>new Response(JSON.stringify({error:message}),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
 if(req.method!=='POST')return fail('Method not allowed',405);
 try {
  const token=req.headers.get('Authorization')?.replace(/^Bearer\s+/i,'');if(!token)return fail('Authentication required',401);
  const url=Deno.env.get('SUPABASE_URL')??'',anon=Deno.env.get('SUPABASE_ANON_KEY')??'';
  const client=createClient(url,anon,{global:{headers:{Authorization:`Bearer ${token}`}},auth:{persistSession:false}});
  const {data:auth,error:authError}=await client.auth.getUser(token);if(authError||!auth.user)return fail('Authentication required',401);
  const body=await req.json() as {id?:string;action?:string};if(!body.id||!['view','download'].includes(body.action??''))return fail('Invalid request',400);
  const {data:doc,error}=await client.rpc('care_admin_document_access',{p_id:body.id,p_action:body.action});if(error||!doc)return fail('Permission or mother consent is missing',403);
  const admin=createClient(url,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')??'',{auth:{persistSession:false}});
  const {data:file,error:fileError}=await admin.storage.from('care-records').download(doc.path);if(fileError||!file){console.error('admin-record: authorized file retrieval failed');return fail('Record unavailable',404);}
  // Private binary response; no public or signed storage URL is exposed to the admin.
  return new Response(file.stream(),{headers:{...corsHeaders,'Content-Type':'application/octet-stream','Content-Disposition':`${body.action==='download'?'attachment':'inline'}; filename="record"`,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
 } catch(error){console.error('admin-record: request failed',error instanceof Error?error.name:'unknown');return fail('Unable to open this record',500);}
});

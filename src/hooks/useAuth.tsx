import { createContext,useContext,useEffect,useState,type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase,safeError } from '@/lib/api';
import type { Account } from '@/types/care';
import { toast } from 'sonner';
interface AuthState { user:User|null;account:Account|null;loading:boolean;refresh:()=>Promise<void>;logout:()=>Promise<void>; }
const AuthContext=createContext<AuthState|null>(null);
export function AuthProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null),[account,setAccount]=useState<Account|null>(null),[loading,setLoading]=useState(true);
 async function load(u:User|null) { setUser(u);if(!u){setAccount(null);setLoading(false);return;} const {data,error}=await supabase.from('care_accounts').select('*').eq('id',u.id).single();if(error){toast.error('Account profile could not be loaded. Please sign in again.');setAccount(null);}else setAccount(data as Account);setLoading(false); }
 async function refresh(){const {data,error}=await supabase.auth.getUser();if(error){toast.error(safeError(error));setLoading(false);return;}await load(data.user);}
 async function logout(){const {error}=await supabase.auth.signOut();if(error){toast.error(safeError(error));return;}setUser(null);setAccount(null);toast.success('Signed out securely.');}
 useEffect(()=>{let mounted=true;supabase.auth.getSession().then(({data,error})=>{if(!mounted)return;if(error)toast.error(safeError(error));void load(data.session?.user??null);setLoading(false);});const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(!mounted)return;if(event==='SIGNED_OUT'){setUser(null);setAccount(null);setLoading(false);}else {setUser(session?.user??null);queueMicrotask(()=>{if(mounted)void load(session?.user??null);});setLoading(false);}});return()=>{mounted=false;subscription.unsubscribe();};},[]);
 useEffect(()=>{if(!user)return;const id=setInterval(()=>{void load(user);},15000);const focus=()=>{void load(user);};window.addEventListener('focus',focus);return()=>{clearInterval(id);window.removeEventListener('focus',focus);};},[user?.id]);
 return <AuthContext.Provider value={{user,account,loading,refresh,logout}}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error('AuthProvider required');return value;}

import { supabase } from '@/lib/api';
import { DEFAULT_THRESHOLDS,METRICS } from '@/constants/care';
import type { DemoSettings,DemoSnapshot,Reading } from '@/types/care';
export function readingsAt(tick:number,timestamp:string):Reading[]{
 const wave=(base:number,amplitude:number,phase:number,decimals=0)=>Number((base+Math.sin(tick*.43+phase)*amplitude+Math.sin(tick*.17+phase)*amplitude*.25).toFixed(decimals));
 const values=[wave(79,7,0),wave(117,7,1),wave(36.7,.3,2,1),wave(101,16,3),wave(17,3,4),wave(97,1.3,5),Math.round(3+Math.sin(tick*.61)*2)];
 return METRICS.map((metric,index)=>({key:metric.key,numeric:values[index],value:metric.key==='bp'?`${values[index]}/${wave(76,5,2)}`:String(values[index]),timestamp}));
}
export function computeSnapshot(settings:DemoSettings,now:number):DemoSnapshot{
 const tick=settings.status==='running'?Math.max(0,Math.floor((now-Date.parse(settings.started_at))/(settings.interval_seconds*1000))):settings.paused_tick;
 const timestamp=new Date(Date.parse(settings.started_at)+tick*settings.interval_seconds*1000).toISOString();
 return {source:'SIMULATED DEMO DATA',status:settings.status,timestamp,tick,readings:settings.status==='stopped'?[]:readingsAt(tick,timestamp),history:settings.status==='stopped'?[]:Array.from({length:Math.min(36,tick+1)},(_,i)=>{const n=Math.max(0,tick-35)+i;return readingsAt(n,new Date(Date.parse(settings.started_at)+n*settings.interval_seconds*1000).toISOString());}),thresholds:settings.thresholds??DEFAULT_THRESHOLDS};
}
let settings:DemoSettings|null=null,offset=0,lastTick=-1,version=-1,connection='loading';
let snapshot:DemoSnapshot={source:'SIMULATED DEMO DATA',status:'loading',timestamp:'',tick:0,readings:[],history:[],thresholds:DEFAULT_THRESHOLDS};
const listeners=new Set<()=>void>();let timer:ReturnType<typeof setInterval>|null=null,poll:ReturnType<typeof setInterval>|null=null;
let held:DemoSnapshot|null=null;
const stored=sessionStorage.getItem('care-demo-paused');if(stored){try{const parsed=JSON.parse(stored) as DemoSnapshot;if(parsed.source==='SIMULATED DEMO DATA'&&Array.isArray(parsed.readings))held=parsed;}catch{sessionStorage.removeItem('care-demo-paused');}}
function emit(){listeners.forEach(listener=>listener());}
function update(){if(!settings||held)return;const next=computeSnapshot(settings,Date.now()+offset);if(next.tick!==lastTick||settings.version!==version||snapshot.status!==next.status){snapshot=next;lastTick=next.tick;version=settings.version;emit();}}
async function sync(){const sent=Date.now();const {data,error}=await supabase.rpc('care_demo_read');if(error||!data){connection='offline';if(!settings){snapshot={...snapshot,status:'unavailable'};emit();}return;}connection='connected';settings=data as DemoSettings;offset=Date.parse(settings.server_now)-(sent+Date.now())/2;update();}
export const demoStore={subscribe(listener:()=>void){listeners.add(listener);if(!timer){void sync();timer=setInterval(update,250);poll=setInterval(()=>{void sync();},3000);window.addEventListener('focus',sync);window.addEventListener('online',sync);}return()=>{listeners.delete(listener);};},getSnapshot:()=>held??snapshot,connection:()=>connection,refresh:sync,capture:()=>structuredClone(held??snapshot),pause(){held={...structuredClone(snapshot),status:'paused locally'};sessionStorage.setItem('care-demo-paused',JSON.stringify(held));emit();},resume(){held=null;sessionStorage.removeItem('care-demo-paused');lastTick=-1;update();void sync();emit();}};

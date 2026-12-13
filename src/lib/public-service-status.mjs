// Public upstream reports, not tenant or project-level monitoring.
export const SOURCES = Object.freeze([
 {id:"data",url:"https://status.supabase.com/api/v2/summary.json"},
 {id:"hosting",url:"https://www.vercel-status.com/api/v2/summary.json"},
]);
export function normalizeIndicator(indicator){
 return ({none:"operational",minor:"degraded",major:"partial",critical:"outage",maintenance:"maintenance"})[indicator] ?? "unknown";
}
export function normalizeReport(raw,now=Date.now()){
 const value=raw?.status?.indicator;
 const status=typeof value==="string"?normalizeIndicator(value):"unknown";
 if(status==="unknown")return "unknown";
 const updated=Date.parse(raw?.page?.updated_at??"");
 // Provider timestamps describe updates, not the polling time. Reject invalid/future values.
 if(!Number.isFinite(updated)||updated>now+300000)return "unknown";
 return status;
}
export function summarize(states){
 const order=["outage","partial","degraded","maintenance","unknown","operational"];
 if(!states.length)return "unknown";
 return order.find(x=>states.includes(x))??"unknown";
}
export function dailyHistory(current,now=Date.now()){
 // Only today's observed report is known. No invented historical uptime.
 return Array.from({length:30},(_,i)=>{
 const d=new Date(now+7*3600000);
 d.setUTCDate(d.getUTCDate()-29+i);
 return {day:d.toISOString().slice(0,10),state:i===29?current:"unknown"};
 });
}
export async function loadPublicStatus(request=fetch,now=Date.now()){
 const services=await Promise.all(SOURCES.map(async source=>{
 let state="unknown";
 try{
 const response=await request(source.url,{headers:{Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(5000),next:{revalidate:300}});
 if(response.ok)state=normalizeReport(await response.json(),now);
 }catch{/* never report normal when unavailable */}
 return {id:source.id,state,days:dailyHistory(state,now)};
 }));
 return {checkedAt:new Date(now).toISOString(),state:summarize(services.map(s=>s.state)),services};
}

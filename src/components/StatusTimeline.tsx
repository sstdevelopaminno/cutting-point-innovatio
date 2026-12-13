"use client";
import {useState} from "react";
import type {StatusDay,ServiceState} from "@/lib/public-service-status.mjs";
const colors:Record<ServiceState,string>={operational:"bg-emerald-500",degraded:"bg-amber-400",partial:"bg-orange-500",outage:"bg-red-600",maintenance:"bg-blue-500",unknown:"bg-slate-300"};
export default function StatusTimeline({days,labels,locale,service}:{days:StatusDay[];labels:Record<ServiceState,string>;locale:string;service:string}){
 const [selected,setSelected]=useState<string|null>(null);
 const current=days.find(d=>d.day===selected)??days.at(-1);
 const th=locale==="th",lo=locale==="lo";
 return <div className="mt-4">
 <div className="grid grid-cols-10 gap-1 sm:grid-cols-[repeat(30,minmax(0,1fr))]" aria-label={service}>
 {days.map(day=><button type="button" key={day.day} aria-pressed={current?.day===day.day} aria-label={`${day.day}: ${labels[day.state]}`} title={`${day.day}: ${labels[day.state]}`} onClick={()=>setSelected(day.day)} className={`h-10 min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${colors[day.state]} ${current?.day===day.day?"ring-2 ring-slate-800 ring-offset-1":""}`}/>)}
 </div><div className="mt-2 flex justify-between text-xs text-slate-600"><span>{days[0]?.day}</span><span>{days.at(-1)?.day}</span></div>
 {current&&<div aria-live="polite" className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm"><strong>{current.day} · {labels[current.state]}</strong><p className="mt-1 text-slate-600">{current.state==="unknown"?(th?"ไม่มีหลักฐานสำหรับวันนี้ จึงยังระบุสาเหตุไม่ได้":lo?"ບໍ່ມີຂໍ້ມູນ":"No verified evidence for this date; cause unknown."):(th?"สถานะจากรายงานล่าสุด ไม่ใช่ Uptime ทั้งวัน รายละเอียดเหตุขัดข้องอยู่ด้านล่าง":lo?"ລາຍງານລ່າສຸດ":"Latest reported state, not whole-day uptime. Incident details below.")}</p></div>}
 </div>;
}

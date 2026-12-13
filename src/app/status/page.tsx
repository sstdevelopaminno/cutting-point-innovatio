import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getRequestedLocale } from "@/lib/locale";
import StatusTimeline from "@/components/StatusTimeline";
import { loadPublicStatus, type ServiceState } from "@/lib/public-service-status.mjs";
export const metadata: Metadata={title:"CPI Service Health | สถานะบริการ",description:"สถานะโครงสร้างพื้นฐานและประกาศบริการ Cutting Point Innovation",alternates:{canonical:"/status"},robots:{index:true,follow:true},openGraph:{title:"CPI Service Health",description:"Cutting Point Innovation infrastructure reports and service notices",url:"/status",siteName:"CUTTING POINT INNOVATION",images:[{url:"/brand/logo-en.png"}]},twitter:{card:"summary",title:"CPI Service Health",description:"Cutting Point Innovation service reports",images:["/brand/logo-icon.png"]}};
export const dynamic="force-dynamic";
const colors:Record<ServiceState,string>={operational:"bg-emerald-500",degraded:"bg-amber-400",partial:"bg-orange-500",outage:"bg-red-600",maintenance:"bg-blue-500",unknown:"bg-slate-300"};
const copy={
 th:{heading:"สถานะบริการ CPI",intro:"ติดตามสถานะโครงสร้างพื้นฐานของ Cutting Point Innovation",summary:"สถานะผู้ให้บริการโครงสร้างพื้นฐาน",history:"รายงานย้อนหลัง 30 วัน",note:"ข้อมูลจากรายงานสาธารณะของผู้ให้บริการ ไม่ใช่การรับรองสถานะของทุกฐานข้อมูลหรือร้านค้า CpiPOS ช่องสีเทาคือไม่มีหลักฐานย้อนหลัง ช่องวันนี้คือรายงานล่าสุด ไม่ใช่ Uptime ตลอดวัน",checked:"ตรวจสอบล่าสุด (เวลาไทย)",data:"บริการโครงสร้างพื้นฐานฐานข้อมูล",hosting:"บริการโครงสร้างพื้นฐานเว็บไซต์",updates:"ประกาศและการบำรุงรักษา",contact:"ติดต่อฝ่ายบริการ",refresh:"โหลดรายงานใหม่",labels:{operational:"รายงานว่าปกติ",degraded:"ประสิทธิภาพลดลง",partial:"ขัดข้องบางส่วน",outage:"ขัดข้อง",maintenance:"บำรุงรักษา",unknown:"ยังไม่ยืนยัน"}},
 en:{heading:"CPI Service Health",intro:"Infrastructure status from Cutting Point Innovation",summary:"Infrastructure provider status",history:"30-day report",note:"Public upstream reports, not verification of every CPI database or store. Grey means no historical evidence. Today represents the latest report, not daily uptime.",checked:"Report checked (ICT)",data:"Database infrastructure",hosting:"Web hosting infrastructure",updates:"Updates and maintenance",contact:"Contact support",refresh:"Reload report",labels:{operational:"Reported operational",degraded:"Degraded",partial:"Partial outage",outage:"Outage",maintenance:"Maintenance",unknown:"Unverified"}},
 lo:{heading:"ສະຖານະບໍລິການ CPI",intro:"ສະຖານະໂຄງສ້າງພື້ນຖານ Cutting Point Innovation",summary:"ສະຖານະຜູ້ໃຫ້ບໍລິການ",history:"ລາຍງານ 30 ວັນ",note:"ລາຍງານຈາກຜູ້ໃຫ້ບໍລິການ. ບໍ່ແມ່ນການຢືນຢັນທຸກຖານຂໍ້ມູນ CPI. ສີເທົາແມ່ນບໍ່ມີຂໍ້ມູນ.",checked:"ກວດສອບລ່າສຸດ (ICT)",data:"ໂຄງສ້າງຖານຂໍ້ມູນ",hosting:"ໂຄງສ້າງເວັບໄຊ",updates:"ປະກາດ",contact:"ຕິດຕໍ່",refresh:"ໂຫຼດໃໝ່",labels:{operational:"ລາຍງານປົກກະຕິ",degraded:"ຊ້າລົງ",partial:"ຂັດຂ້ອງບາງສ່ວນ",outage:"ຂັດຂ້ອງ",maintenance:"ບຳລຸງຮັກສາ",unknown:"ຍັງບໍ່ຢືນຢັນ"}}
} as const;
export default async function StatusPage(){
 const locale=await getRequestedLocale();const t=copy[locale]??copy.th;
 const report=await loadPublicStatus();
 return <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-8">
 <div className="mx-auto max-w-4xl space-y-6">
 <header className="rounded-2xl bg-white p-6 border border-slate-200">
 <Image src="/brand/logo-navbar.png" alt="Cutting Point Innovation" width={220} height={64} className="h-auto w-48 object-contain" />
 <p className="mt-6 text-xs font-bold tracking-widest text-blue-700">CPI SERVICE HEALTH</p>
 <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t.heading}</h1><p className="mt-2 text-slate-600">{t.intro}</p>
 </header>
 <section className="rounded-2xl border border-slate-200 bg-white p-6" aria-label={t.summary}>
 <p className="text-sm text-slate-600">{t.summary}</p><h2 className="mt-3 flex items-center gap-3 text-xl font-bold"><span aria-hidden="true" className={`h-4 w-4 shrink-0 rounded-full ${colors[report.state]}`}/>{t.labels[report.state]}</h2>
 <p className="mt-3 text-sm text-slate-600">{t.checked}: <time dateTime={report.checkedAt}>{new Intl.DateTimeFormat(locale==="th"?"th-TH":locale==="lo"?"lo-LA":"en-GB",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Bangkok"}).format(new Date(report.checkedAt))}</time></p>
 </section>
 <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6" aria-label={t.history}>
 <h2 className="text-xl font-bold">{t.history}</h2>
 {report.services.map(service=><article key={service.id} className="mt-6 border-t border-slate-100 pt-5">
 <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">{service.id==="data"?t.data:t.hosting}</h3><span className="flex items-center gap-2 text-sm"><span aria-hidden="true" className={`h-3 w-3 rounded-full ${colors[service.state]}`}/>{t.labels[service.state]}</span></div>
 <StatusTimeline days={service.days} labels={t.labels} locale={locale} service={service.id==="data"?t.data:t.hosting} />
 </article>)}
 <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-700">{Object.entries(t.labels).map(([key,label])=><span key={key} className="flex items-center gap-1.5"><span aria-hidden="true" className={`h-3 w-3 rounded-sm ${colors[key as ServiceState]}`}/>{label}</span>)}</div>
 <p className="mt-5 text-sm leading-relaxed text-slate-600">{t.note}</p>
 </section>
 <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-bold">{locale==="th"?"เหตุขัดข้องและสาเหตุ":locale==="lo"?"ເຫດຂັດຂ້ອງ":"Incidents and causes"}</h2><p className="mt-2 text-sm text-slate-600">{locale==="th"?"รายงานเหตุขัดข้องด้านล่างเป็นข้อมูลสาธารณะจากโครงสร้างพื้นฐาน ไม่ใช่ข้อสรุปสาเหตุของระบบ CPI โดยตรง":locale==="lo"?"ລາຍງານຈາກໂຄງສ້າງພື້ນຖານ":"Public infrastructure incident reports; not a verified CPI root cause."}</p>{report.services.map(service=><article key={service.id} className="mt-4 border-t pt-3"><h3 className="font-semibold">{service.id==="data"?t.data:t.hosting}</h3>{service.incidents.length?service.incidents.map((incident,i)=><details key={i} className="mt-2 rounded-lg border p-3"><summary className="cursor-pointer break-words font-medium">{incident.title}</summary><p className="mt-2 break-words text-sm text-slate-700 whitespace-pre-wrap">{incident.detail}</p>{incident.updatedAt&&<time className="mt-2 block text-xs text-slate-500" dateTime={incident.updatedAt}>{incident.updatedAt}</time>}</details>):<p className="mt-2 text-sm text-slate-600">{locale==="th"?"ไม่มีรายละเอียดเหตุขัดข้องที่ยืนยันได้จากรายงานนี้":locale==="lo"?"ບໍ່ມີລາຍລະອຽດທີ່ຢືນຢັນ":"No verified incident details in this report."}</p>}</article>)}</section><nav className="flex flex-wrap gap-3"><Link className="rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white" href="/updates">{t.updates}</Link><Link className="rounded-lg border border-slate-300 bg-white px-4 py-3 font-semibold" href="/contact">{t.contact}</Link></nav>
 </div></main>;
}

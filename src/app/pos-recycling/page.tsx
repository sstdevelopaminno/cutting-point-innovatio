import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cuttingpointinnovation.com").replace(/\/+$/, "");
const title = "โปรแกรมร้านรับซื้อของเก่าและรีไซเคิล | CpiPOS";
const description = "CpiPOS CUSTOM RW ระบบเฉพาะทางสำหรับร้านรับซื้อของเก่าและรีไซเคิล วางแผนงานรับซื้อ ชั่งน้ำหนัก ราคาตามประเภทวัสดุ และเอกสาร ติดต่อทีมงานเพื่อประเมินระบบตามร้าน";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/pos-recycling" },
  openGraph: { title, description, url: baseUrl + "/pos-recycling", type: "website" },
  robots: { index: true, follow: true },
};
const topics = [
  ["รับซื้อและชั่งน้ำหนัก", "กำหนดขั้นตอนรับซื้อ หน่วยน้ำหนัก น้ำหนักสุทธิ และการตรวจสอบเครื่องชั่งที่ร้านใช้งาน"],
  ["ราคาแยกตามวัสดุ", "วางแผนหมวดหมู่ เช่น กระดาษ พลาสติก และโลหะ พร้อมเงื่อนไขราคารับซื้อของร้าน"],
  ["เอกสารและรายงาน", "หารือรูปแบบหลักฐานรับซื้อ ข้อมูลคู่ค้า สต๊อก และรายงานที่ต้องใช้จริง"],
  ["อุปกรณ์และสาขา", "ตรวจความเข้ากันได้ของเครื่องพิมพ์ เครื่องชั่ง และสิทธิ์ผู้ใช้งานก่อนติดตั้ง"],
];
export default function RecyclingPage() {
  return <>
    <StructuredData locale="th" service={{name:"CpiPOS CUSTOM RW",description,serviceType:"Recycling business software",url:baseUrl+"/pos-recycling"}} breadcrumbs={[{name:"หน้าแรก",item:baseUrl+"/"},{name:"ระบบ POS",item:baseUrl+"/pos"},{name:"ร้านรับซื้อของเก่า",item:baseUrl+"/pos-recycling"}]} />
    <main className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <p className="font-bold text-emerald-800">CpiPOS · CUSTOM RW</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">โปรแกรมร้านรับซื้อของเก่าและธุรกิจรีไซเคิล</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">ระบบเฉพาะทางสำหรับร้านที่ต้องการจัดกระบวนการรับซื้อและบริหารข้อมูลวัสดุให้เป็นระบบ โดยทีมงานประเมิน workflow และอุปกรณ์ตามการทำงานจริงของแต่ละร้าน</p>
          <Link href="/contact?utm_source=website&utm_medium=custom_rw&utm_campaign=recycling_inbound" className="mt-8 inline-block rounded-full bg-emerald-700 px-6 py-3 font-bold text-white">ปรึกษาทีมงานและขอสาธิตระบบ</Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-black">วางระบบรับซื้อของเก่าให้ตรงกับงานจริง</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">{topics.map(([name,body])=><article key={name} className="rounded-2xl border border-slate-200 p-6"><h3 className="text-xl font-bold">{name}</h3><p className="mt-3 leading-8 text-slate-600">{body}</p></article>)}</div>
        <p className="mt-8 leading-8 text-slate-600">ขอบเขตฟังก์ชัน การเชื่อมต่ออุปกรณ์ ระยะเวลาติดตั้ง และค่าใช้จ่าย CUSTOM ขึ้นอยู่กับผลประเมินและข้อตกลงของแต่ละร้าน ไม่ใช่ทุกฟังก์ชันจะรวมอยู่ในแพ็กเกจทั่วไป</p>
        <div className="mt-6 flex flex-wrap gap-6"><Link href="/pos" className="font-bold text-blue-700">ดูระบบ CpiPOS</Link><Link href="/packages/pos" className="font-bold text-blue-700">ดูแพ็กเกจทั่วไป</Link><Link href="/contact?utm_source=website&utm_medium=custom_rw&utm_campaign=recycling_inbound&utm_content=consultation" className="font-bold text-emerald-700">สอบถามราคา CUSTOM</Link></div>
      </section>
    </main>
  </>;
}

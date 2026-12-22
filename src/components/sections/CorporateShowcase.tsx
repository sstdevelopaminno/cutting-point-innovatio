"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Store, Utensils, Recycle, MonitorCog, Handshake, Camera } from "lucide-react";
import { useLang } from "@/components/LangContext";
import { featuredRetailPhotos, retailFieldPhotos } from "@/lib/retail-field-stories";

const copy = {
  th: {
    intro: "จากการลงพื้นที่จริง สู่ระบบที่ตอบโจทย์ธุรกิจ",
    detail: "CPI ทำงานร่วมกับผู้ประกอบการ ตั้งแต่สำรวจหน้างาน จัดการข้อมูลสินค้า ไปจนถึงการแนะนำการใช้ระบบและอุปกรณ์หน้าร้าน",
    album: "ดูอัลบั้มผลงานทั้งหมด",
    latest: "ผลงานล่าสุด · ค้าปลีก–ค้าส่ง",
    solutions: "โซลูชันที่เหมาะกับธุรกิจของคุณ",
    solutionsDetail: "เลือกแนวทางตามรูปแบบร้านและการทำงานจริงของธุรกิจ",
    cards: [
      ["CpiPOS ค้าปลีก–ค้าส่ง", "บริหารงานขาย สินค้า สต๊อก และรูปแบบการขายที่เหมาะกับร้าน"],
      ["CpiPOS ร้านอาหาร / Custom", "ปรึกษาการออกแบบระบบรับออเดอร์ จุดขาย และการทำงานเฉพาะร้านอาหารและแฟรนไชส์"],
      ["CpiPOS Recycling", "ระบบสำหรับธุรกิจรับซื้อของเก่าและงานรีไซเคิล"],
      ["CPI Software Solutions", "รับพัฒนาเว็บไซต์ ระบบงาน และแอปพลิเคชันตามความต้องการขององค์กร"],
    ],
    more: "ดูโซลูชัน",
    partner: "เติบโตไปด้วยกันกับ CPI",
    partnerDetail: "หากคุณเป็นผู้ประกอบการ ผู้จัดจำหน่ายอุปกรณ์ หรือพันธมิตรทางธุรกิจ มาคุยกันเพื่อหาโอกาสร่วมงานที่เหมาะสม",
    contact: "พูดคุยกับทีม CPI",
  },
  en: {
    intro: "Real fieldwork. Solutions built around your business.",
    detail: "CPI works with business owners on site, from product catalog preparation to hands-on guidance with store systems and equipment.",
    album: "Explore all field stories",
    latest: "Latest fieldwork · Retail & wholesale",
    solutions: "Find the right solution for your business",
    solutionsDetail: "Explore options based on your store's day-to-day operations.",
    cards: [
      ["CpiPOS Retail & Wholesale", "Sales, products, inventory and workflows suited to the store."],
      ["CpiPOS Restaurant / Custom", "Discuss tailored ordering and point-of-sale workflows for restaurants and franchises."],
      ["CpiPOS Recycling", "A POS solution for scrap purchasing and recycling businesses."],
      ["CPI Software Solutions", "Website, application and business-system development for your organization."],
    ],
    more: "Explore solution",
    partner: "Grow together with CPI",
    partnerDetail: "Business owners, equipment distributors and prospective partners: let’s discuss how we can work together.",
    contact: "Talk to the CPI team",
  },
  lo: {
    intro: "ລົງພື້ນທີ່ຈິງ ພັດທະນາລະບົບໃຫ້ເໝາະກັບທຸລະກິດ",
    detail: "CPI ເຮັດວຽກກັບຜູ້ປະກອບການຢູ່ໜ້າງານ ຕັ້ງແຕ່ຈັດການລາຍການສິນຄ້າຈົນເຖິງແນະນຳການໃຊ້ລະບົບແລະອຸປະກອນ.",
    album: "ເບິ່ງອະລະບ້ຳຜົນງານທັງໝົດ",
    latest: "ຜົນງານລ່າສຸດ · ຂາຍຍ່ອຍ–ຂາຍສົ່ງ",
    solutions: "ໂຊລູຊັນສຳລັບທຸລະກິດຂອງທ່ານ",
    solutionsDetail: "ເລືອກຕາມຮູບແບບຮ້ານແລະການເຮັດວຽກຈິງ.",
    cards: [
      ["CpiPOS ຂາຍຍ່ອຍ–ຂາຍສົ່ງ", "ຈັດການການຂາຍ ສິນຄ້າ ສະຕັອກ ແລະວຽກໜ້າຮ້ານ"],
      ["CpiPOS ຮ້ານອາຫານ / Custom", "ປຶກສາການອອກແບບລະບົບຮັບອໍເດີ ແລະວຽກໜ້າຮ້ານອາຫານ"],
      ["CpiPOS Recycling", "ລະບົບສຳລັບທຸລະກິດຮັບຊື້ຂອງເກົ່າແລະຣີໄຊເຄິນ"],
      ["CPI Software Solutions", "ພັດທະນາເວັບໄຊ ແອັບ ແລະລະບົບຕາມຄວາມຕ້ອງການ"],
    ],
    more: "ເບິ່ງລາຍລະອຽດ",
    partner: "ເຕີບໂຕໄປນຳກັນກັບ CPI",
    partnerDetail: "ຂໍເຊີນຜູ້ປະກອບການ ຜູ້ຈຳໜ່າຍອຸປະກອນ ແລະຄູ່ຮ່ວມທຸລະກິດ ມາປຶກສາໂອກາດຮ່ວມງານ.",
    contact: "ປຶກສາທີມ CPI",
  },
};

const solutions = [
  { icon: Store, href: "/pos", accent: "bg-blue-100 text-blue-700" },
  { icon: Utensils, href: "/contact?utm_source=website&utm_medium=homepage&utm_campaign=cpipos_custom&utm_content=restaurant#contact-form", accent: "bg-orange-100 text-orange-700" },
  { icon: Recycle, href: "/pos-recycling", accent: "bg-emerald-100 text-emerald-700" },
  { icon: MonitorCog, href: "/services", accent: "bg-indigo-100 text-indigo-700" },
];

export default function CorporateShowcase() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section id="cpipos-field-gallery" className="scroll-mt-24 bg-white py-14 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-bold text-blue-700"><Camera className="h-4 w-4" aria-hidden="true" />{t.latest} · {retailFieldPhotos.length} {lang === "th" ? "ภาพ" : lang === "lo" ? "ຮູບ" : "photos"}</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">{t.intro}</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">{t.detail}</p>
          </div>
          <Link href="/pos-installations#latest-fieldwork" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">{t.album}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-[1.45fr_1fr] lg:grid-rows-2">
          {featuredRetailPhotos.map((photo, index) => (
            <Link key={photo.src} href="/pos-installations#latest-fieldwork" className={`group relative isolate block w-full min-w-0 min-h-52 overflow-hidden rounded-2xl bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${index === 0 ? "aspect-[16/10] sm:aspect-[16/9] lg:row-span-2 lg:aspect-auto" : "aspect-[16/8] lg:aspect-auto"}`}>
              <Image src={photo.src} alt={photo.caption[lang]} fill sizes={index === 0 ? "(min-width: 1024px) 58vw, 95vw" : "(min-width: 1024px) 38vw, 95vw"} className="object-cover transition duration-500 motion-safe:group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
                <h3 className={`min-w-0 font-bold leading-snug text-white ${index === 0 ? "text-xl sm:text-2xl" : "text-base sm:text-lg"}`}>{photo.caption[lang]}</h3>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
        <div id="corporate-solutions" className="scroll-mt-24 pt-16 sm:pt-20">
          <h2 className="text-3xl font-black leading-tight text-slate-950 sm:text-4xl">{t.solutions}</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">{t.solutionsDetail}</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {solutions.map(({ icon: Icon, href, accent }, index) => (
              <Link key={href} href={href} className="group flex min-h-60 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${accent}`}><Icon className="h-6 w-6" aria-hidden="true" /></div>
                <h3 className="mt-4 text-lg font-extrabold leading-snug text-slate-950">{t.cards[index][0]}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{t.cards[index][1]}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700">{t.more}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-2xl bg-[#071c37] p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <Handshake className="mt-1 h-8 w-8 shrink-0 text-cyan-300" aria-hidden="true" />
            <div><h2 className="text-2xl font-black">{t.partner}</h2><p className="mt-2 max-w-3xl text-sm leading-7 text-slate-200">{t.partnerDetail}</p></div>
          </div>
          <Link href="/contact?utm_source=website&utm_medium=homepage&utm_campaign=cpi_partnership&utm_content=field_showcase#contact-form" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-blue-50">{t.contact}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

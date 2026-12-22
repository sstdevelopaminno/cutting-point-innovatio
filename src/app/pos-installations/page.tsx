import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import Image from "next/image";
import { retailFieldPhotos } from "@/lib/retail-field-stories";
import { getRequestedLocale } from "@/lib/locale";

const baseUrl = "https://www.cuttingpointinnovation.com";

const galleryCopy = {
  th: {
    title: "ผลงานติดตั้งระบบ POS ร้านค้าจริง | CpiPOS",
    description: "ชมภาพผลงานลงพื้นที่จริงของ CPI ตั้งแต่ระบบ POS ค้าปลีก–ค้าส่ง การจัดการสินค้าและสต๊อก ไปจนถึงการสาธิตอุปกรณ์สำหรับร้านอาหารและร้านค้า",
    eyebrow: "CpiPOS · เรื่องราวจากหน้างาน",
    heading: "ผลงานลงพื้นที่ สาธิต และแนะนำระบบ POS ให้ร้านค้าจริง",
    intro: "เราให้ความสำคัญกับการใช้งานจริงของร้านค้า ตั้งแต่การสาธิตบนแท็บเล็ต การแนะนำหน้าขาย ไปจนถึงการทำความเข้าใจอุปกรณ์ที่ร้านใช้อยู่",
    trial: "ทดลองใช้ฟรี 7 วัน", consult: "สอบถามการติดตั้งและอุปกรณ์", latestLink: "ชมผลงานล่าสุด", earlierLink: "ชมผลงานก่อนหน้า",
    home: "หน้าแรก", pos: "ระบบ POS", portfolio: "ผลงานลงพื้นที่",
    stories: "บันทึกการลงพื้นที่ของ CpiPOS", storiesDescription: "ตัวอย่างกิจกรรมจากภาพหน้างานที่ได้รับอนุญาตให้เผยแพร่ โดยปิดบังข้อมูลอ่อนไหวที่จำเป็น",
    earlierDescription: "ภาพจากการแนะนำ สาธิต และทดลองใช้งานอุปกรณ์ POS ในสถานที่จริง",
    CTA: "กำลังมองหาระบบ POS สำหรับร้านของคุณ?", CTADescription: "ทดลองระบบบนอุปกรณ์ที่รองรับ แล้วปรึกษาทีมงานเกี่ยวกับรูปแบบการใช้งานและอุปกรณ์ที่เหมาะสมกับร้าน",
    posLink: "ดูระบบ CpiPOS", androidLink: "POS บน Android", priceLink: "ดูราคาแพ็กเกจ", partnership: "พูดคุยเรื่องพันธมิตร",
    photos: "ภาพ",
  },
  en: {
    title: "Real POS installations & fieldwork | CpiPOS",
    description: "Explore real CPI fieldwork, from retail and wholesale POS, product and inventory checks to equipment demonstrations in restaurants and stores.",
    eyebrow: "CpiPOS · Stories from the field",
    heading: "Real stores. Hands-on POS demonstrations and guidance.",
    intro: "We focus on practical store operations, from tablet demonstrations and checkout guidance to understanding the equipment already used on site.",
    trial: "Start a 7-day free trial", consult: "Discuss installation and equipment", latestLink: "Latest fieldwork", earlierLink: "Earlier fieldwork",
    home: "Home", pos: "POS systems", portfolio: "Fieldwork portfolio",
    stories: "CpiPOS field stories", storiesDescription: "Examples from authorized field photographs, with sensitive details masked where necessary.",
    earlierDescription: "Photos of POS demonstrations, guidance and equipment trials at real businesses.",
    CTA: "Looking for a POS system for your store?", CTADescription: "Try the system on a compatible device and discuss the right workflow and equipment with our team.",
    posLink: "Explore CpiPOS", androidLink: "Android POS", priceLink: "View packages", partnership: "Discuss a partnership",
    photos: "photos",
  },
  lo: {
    title: "ຜົນງານຕິດຕັ້ງລະບົບ POS ຢູ່ຮ້ານຈິງ | CpiPOS",
    description: "ເບິ່ງຜົນງານລົງພື້ນທີ່ຂອງ CPI ທັງ POS ຂາຍຍ່ອຍ–ຂາຍສົ່ງ ການຈັດການສິນຄ້າ ແລະສາທິດອຸປະກອນໃນຮ້ານ.",
    eyebrow: "CpiPOS · ເລື່ອງລາວຈາກໜ້າງານ",
    heading: "ຜົນງານລົງພື້ນທີ່ ສາທິດ ແລະແນະນຳລະບົບ POS ໃນຮ້ານຈິງ",
    intro: "ເຮົາເນັ້ນການໃຊ້ງານຈິງ ຕັ້ງແຕ່ສາທິດແທັບເລັດ ແນະນຳການຂາຍ ຈົນເຖິງການເຂົ້າໃຈອຸປະກອນຂອງຮ້ານ.",
    trial: "ທົດລອງຟຣີ 7 ມື້", consult: "ສອບຖາມການຕິດຕັ້ງແລະອຸປະກອນ", latestLink: "ຜົນງານລ່າສຸດ", earlierLink: "ຜົນງານກ່ອນໜ້າ",
    home: "ໜ້າຫຼັກ", pos: "ລະບົບ POS", portfolio: "ຜົນງານລົງພື້ນທີ່",
    stories: "ເລື່ອງລາວຈາກໜ້າງານ CpiPOS", storiesDescription: "ຕົວຢ່າງຮູບຈາກໜ້າງານທີ່ໄດ້ຮັບອະນຸຍາດ ໂດຍປິດບັງຂໍ້ມູນອ່ອນໄຫວຕາມຄວາມຈຳເປັນ.",
    earlierDescription: "ຮູບພາບການແນະນຳ ສາທິດ ແລະທົດລອງອຸປະກອນ POS ໃນຮ້ານຈິງ.",
    CTA: "ກຳລັງຊອກຫາລະບົບ POS ສຳລັບຮ້ານບໍ?", CTADescription: "ທົດລອງໃນອຸປະກອນທີ່ຮອງຮັບ ແລະປຶກສາທີມງານເລື່ອງການໃຊ້ງານ.",
    posLink: "ເບິ່ງ CpiPOS", androidLink: "POS ໃນ Android", priceLink: "ເບິ່ງແພັກເກດ", partnership: "ປຶກສາການຮ່ວມທຸລະກິດ",
    photos: "ຮູບ",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestedLocale();
  const t = galleryCopy[lang];
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: "/pos-installations" },
    openGraph: {
      title: t.title, description: t.description, url: `${baseUrl}/pos-installations`,
      type: "website", locale: { th: "th_TH", en: "en_US", lo: "lo_LA" }[lang],
      images: [{ url: retailFieldPhotos[0].src, width: 1536, height: 864, alt: retailFieldPhotos[0].caption[lang] }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [retailFieldPhotos[0].src] },
    robots: { index: true, follow: true },
  };
}

const gallery = [
  { src: "/pos-installations/field-01.webp", alt: { th: "ผู้ประกอบการยืนคู่กับแท็บเล็ตระบบขายหน้าร้านภายในร้านค้าผลไม้", en: "Store owner with a POS tablet in a fruit shop", lo: "ຜູ້ປະກອບການກັບແທັບເລັດ POS ໃນຮ້ານໝາກໄມ້" } },
  { src: "/pos-installations/field-02.webp", alt: { th: "หน้าจอระบบ POS บนคอมพิวเตอร์ระหว่างสาธิตการขายที่เคาน์เตอร์", en: "POS screen during a checkout demonstration", lo: "ຈໍ POS ຂະນະສາທິດການຂາຍ" } },
  { src: "/pos-installations/field-03.webp", alt: { th: "แนะนำวิธีใช้งานระบบขายหน้าร้าน POS บนจอคอมพิวเตอร์", en: "Guidance on using the POS computer screen", lo: "ແນະນຳການໃຊ້ງານຈໍ POS" } },
  { src: "/pos-installations/field-04.webp", alt: { th: "พนักงานใช้งานเครื่องอ่านบาร์โค้ดร่วมกับจอขายหน้าร้าน", en: "Store staff using a barcode scanner with the checkout screen", lo: "ພະນັກງານໃຊ້ເຄື່ອງອ່ານບາໂຄດກັບຈໍຂາຍ" } },
  { src: "/pos-installations/field-05.webp", alt: { th: "ทีมงานสาธิตหน้าจอระบบ POS และการทำรายการขายหน้าร้าน", en: "Team demonstrating the POS screen and checkout process", lo: "ທີມງານສາທິດຈໍ POS ແລະຂັ້ນຕອນຂາຍ" } },
  { src: "/pos-installations/field-06.webp", alt: { th: "บรรยากาศเคาน์เตอร์เครื่องดื่มและร้านค้าระหว่างลงพื้นที่", en: "Beverage counter and shop during fieldwork", lo: "ເຄົາເຕີເຄື່ອງດື່ມແລະຮ້ານຂະນະລົງພື້ນທີ່" } },
  { src: "/pos-installations/field-07.webp", alt: { th: "ทีมงานและพนักงานร่วมเรียนรู้การใช้งาน POS ที่เคาน์เตอร์", en: "Team and staff learning POS at the counter", lo: "ທີມງານແລະພະນັກງານຮຽນຮູ້ POS ທີ່ເຄົາເຕີ" } },
  { src: "/pos-installations/field-08.webp", alt: { th: "ทีมงานกำลังแนะนำระบบขายหน้าร้านให้ผู้ใช้งาน", en: "Team introducing the POS system to users", lo: "ທີມງານແນະນຳລະບົບ POS ໃຫ້ຜູ້ໃຊ້" } },
  { src: "/pos-installations/field-09.webp", alt: { th: "พนักงานร้านค้าสาธิตใช้งานจอ POS ที่จุดชำระเงิน", en: "Staff demonstrating POS at the payment counter", lo: "ພະນັກງານສາທິດ POS ທີ່ຈຸດຊຳລະເງິນ" } },
  { src: "/pos-installations/field-10.webp", alt: { th: "การสาธิตระบบขายหน้าร้านและหน้าจอ POS", en: "POS system and screen demonstration", lo: "ສາທິດລະບົບແລະຈໍ POS" } },
  { src: "/pos-installations/field-12.webp", alt: { th: "ตัวอย่างหน้าจอแท็บเล็ต POS ที่จุดขายโดยปิดบังข้อมูลบนจอ", en: "Tablet POS checkout screen with details masked", lo: "ຈໍແທັບເລັດ POS ທີ່ປິດບັງຂໍ້ມູນ" } },
  { src: "/pos-installations/field-13.webp", alt: { th: "บรรยากาศร้านจำหน่ายผลไม้และสินค้าภายในอาคาร", en: "Fruit and goods on display inside the store", lo: "ບັນຍາກາດຮ້ານໝາກໄມ້ແລະສິນຄ້າພາຍໃນຮ້ານ" } },
  { src: "/pos-installations/field-17.webp", alt: { th: "ทีมงานลงพื้นที่แนะนำระบบ POS ในบริเวณเคาน์เตอร์ขาย", en: "Team guiding POS use at the sales counter", lo: "ທີມງານແນະນຳ POS ທີ່ເຄົາເຕີຂາຍ" } },
  { src: "/pos-installations/field-19.webp", alt: { th: "ชุดอุปกรณ์ POS หลายจอ คอมพิวเตอร์ และลิ้นชักเก็บเงิน", en: "POS setup with displays, computer and cash drawer", lo: "ຊຸດ POS ມີຈໍ ຄອມພິວເຕີ ແລະລິ້ນຊັກເງິນ" } },
  { src: "/pos-installations/field-20.webp", alt: { th: "การสาธิตระบบ POS บนจอและเครื่องพิมพ์ใบเสร็จที่ร้าน", en: "POS screen and receipt printer demonstration", lo: "ສາທິດຈໍ POS ແລະເຄື່ອງພິມໃບບິນ" } },
];

const stories = {
  th: [
    ["POS ร้านค้าปลีก", "สาธิต CpiPOS บนแท็บเล็ต ณ ร้านค้าปลีก", "ตัวอย่างการแนะนำหน้าขาย CpiPOS บนแท็บเล็ต พร้อมอธิบายการใช้งานให้ผู้ประกอบการในพื้นที่จำหน่ายสินค้า"],
    ["POS ร้านอาหารและเครื่องดื่ม", "แนะนำการขายหน้าร้านและอุปกรณ์ที่เคาน์เตอร์", "บรรยากาศการสาธิตระบบขายหน้าร้านบนคอมพิวเตอร์ พร้อมการใช้งานร่วมกับอุปกรณ์ที่เคาน์เตอร์"],
    ["อุปกรณ์ POS", "ทดสอบการใช้งานระบบ POS และเครื่องพิมพ์ใบเสร็จ", "ตัวอย่างชุดอุปกรณ์ POS และเครื่องพิมพ์ใบเสร็จ โดยการรองรับจริงขึ้นอยู่กับรุ่นและการตั้งค่า"],
  ],
  en: [
    ["Retail POS", "CpiPOS tablet demonstration in a retail store", "Introducing the CpiPOS checkout screen on a tablet and explaining it to the store operator."],
    ["Food and beverage POS", "Checkout workflows and counter equipment", "Demonstrating computer-based checkout and connected counter equipment."],
    ["POS equipment", "Testing POS and receipt printers", "Example POS setups and receipt printers. Compatibility depends on the model and configuration."],
  ],
  lo: [
    ["POS ຂາຍຍ່ອຍ", "ສາທິດ CpiPOS ໃນແທັບເລັດຢູ່ຮ້ານ", "ແນະນຳໜ້າຂາຍ CpiPOS ໃນແທັບເລັດໃຫ້ຜູ້ປະກອບການ."],
    ["POS ອາຫານແລະເຄື່ອງດື່ມ", "ແນະນຳການຂາຍແລະອຸປະກອນເຄົາເຕີ", "ສາທິດການຂາຍໃນຄອມພິວເຕີແລະອຸປະກອນທີ່ເຄົາເຕີ."],
    ["ອຸປະກອນ POS", "ທົດລອງ POS ແລະເຄື່ອງພິມໃບບິນ", "ຕົວຢ່າງຊຸດ POS ແລະເຄື່ອງພິມ. ການຮອງຮັບຂຶ້ນກັບຮຸ່ນແລະການຕັ້ງຄ່າ."],
  ],
} as const;

export default async function PosInstallationsPage() {
  const lang = await getRequestedLocale();
  const t = galleryCopy[lang];
  const latest = {
    th: { heading: "ผลงานล่าสุด · CpiPOS ค้าปลีก–ค้าส่ง", description: "ตั้งแต่ตรวจข้อมูลสินค้าและสต๊อก ไปจนถึงจัดเตรียมเครื่อง POS และแนะนำการใช้งานที่ร้านจริง", previous: "อัลบั้มลงพื้นที่ก่อนหน้า", all: "ดูภาพเต็ม" },
    en: { heading: "Latest fieldwork · CpiPOS retail & wholesale", description: "On-site product checks, POS equipment preparation and hands-on guidance.", previous: "Earlier field stories", all: "View full photo" },
    lo: { heading: "ຜົນງານລ່າສຸດ · CpiPOS ຂາຍຍ່ອຍ–ຂາຍສົ່ງ", description: "ກວດສິນຄ້າ ຈັດກຽມເຄື່ອງ POS ແລະແນະນຳການໃຊ້ງານໃນຮ້ານ.", previous: "ອະລະບ້ຳກ່ອນໜ້າ", all: "ເບິ່ງຮູບເຕັມ" },
  }[lang];
  return (
    <>
      <StructuredData locale={lang} breadcrumbs={[
        { name: t.home, item: `${baseUrl}/` },
        { name: t.pos, item: `${baseUrl}/pos` },
        { name: t.portfolio, item: `${baseUrl}/pos-installations` },
      ]} />
      <main className="min-h-screen bg-white text-slate-900">
        <section className="bg-gradient-to-b from-blue-50 to-white border-b border-blue-100">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <p className="text-sm font-bold text-blue-700">{t.eyebrow}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">{t.heading}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{t.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/trial/pos?utm_source=website&utm_medium=field_stories&utm_campaign=cpipos_trial" className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700">{t.trial}</Link>
              <Link href="/contact?utm_source=website&utm_medium=field_stories&utm_campaign=cpipos_contact#contact-form" className="rounded-full border border-blue-300 px-6 py-3 text-sm font-bold text-blue-800 hover:bg-blue-50">{t.consult}</Link>
            </div>
            <nav aria-label={t.portfolio} className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-blue-800">
              <a href="#latest-fieldwork" className="underline">{t.latestLink} · {retailFieldPhotos.length} {t.photos}</a>
              <a href="#earlier-fieldwork" className="underline">{t.earlierLink} · {gallery.length} {t.photos}</a>
            </nav>
          </div>
        </section>
        <section id="latest-fieldwork" className="scroll-mt-24 border-b border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <p className="text-sm font-bold text-blue-700">{retailFieldPhotos.length} {lang === "th" ? "ภาพใหม่" : lang === "lo" ? "ຮູບໃໝ່" : "new photos"}</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">{latest.heading}</h2>
            <p className="mt-4 max-w-3xl leading-8 text-slate-600">{latest.description}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {retailFieldPhotos.map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`${latest.all}: ${photo.caption[lang]}`} className="group block overflow-hidden focus-visible:outline-2 focus-visible:outline-blue-600">
                    <Image src={photo.src} alt={photo.caption[lang]} width={1536} height={864} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-video w-full object-cover transition motion-safe:group-hover:scale-105" />
                  </a>
                  <figcaption className="p-4 text-sm font-medium leading-6 text-slate-700">{photo.caption[lang]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-black">{t.stories}</h2>
          <p className="mt-3 max-w-3xl leading-8 text-slate-600">{t.storiesDescription}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {stories[lang].map(([category, title, description]) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <p className="text-xs font-black text-blue-700">{category}</p>
                <h3 className="mt-3 text-xl font-black leading-8">{title}</h3>
                <p className="mt-4 leading-8 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-16" id="earlier-fieldwork" aria-labelledby="field-gallery-heading">
          <h2 id="field-gallery-heading" className="text-3xl font-black">{latest.previous} · {gallery.length} {lang === "th" ? "ภาพ" : lang === "lo" ? "ຮູບ" : "photos"}</h2>
          <p className="mt-3 text-slate-600">{t.earlierDescription}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((photo) => (
              <figure key={photo.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`${latest.all}: ${photo.alt[lang]}`} className="block focus-visible:outline-2 focus-visible:outline-blue-600">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.alt[lang]} width={1400} height={900} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                </a>
                <figcaption className="p-4 text-sm text-slate-600">{photo.alt[lang]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="border-t border-slate-200 bg-blue-50 py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-black">{t.CTA}</h2>
            <p className="mt-4 max-w-3xl leading-8 text-slate-700">{t.CTADescription}</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/pos" className="font-bold text-blue-800 underline">{t.posLink}</Link>
              <Link href="/pos-android" className="font-bold text-blue-800 underline">{t.androidLink}</Link>
              <Link href="/packages/pos" className="font-bold text-blue-800 underline">{t.priceLink}</Link>
              <Link href="/contact?utm_source=website&utm_medium=field_stories&utm_campaign=cpi_partnership#contact-form" className="font-bold text-blue-800 underline">{t.partnership}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

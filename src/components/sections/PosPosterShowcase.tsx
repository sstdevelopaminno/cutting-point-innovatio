"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangContext";

const posters = [
  { file: "android-features", title: { th: "ใช้งานบนมือถือและแท็บเล็ต Android", en: "Android phone and tablet POS", lo: "POS ເທິງມືຖື ແລະ ແທັບເລັດ Android" }, action: "trial" },
  { file: "mobile-pos", title: { th: "ระบบ POS บนมือถือ", en: "Mobile POS", lo: "POS ເທິງມືຖື" }, action: "downloads" },
  { file: "windows-retail", title: { th: "CpiPOS Desktop สำหรับร้านค้าปลีก", en: "Windows Desktop POS for retail", lo: "CpiPOS Desktop ສຳລັບຮ້ານຄ້າປີກ" }, action: "downloads" },
  { file: "business-types", title: { th: "เหมาะกับธุรกิจหลากหลายประเภท", en: "POS for different businesses", lo: "POS ສຳລັບທຸລະກິດຫຼາຍປະເພດ" }, action: "trial" },
  { file: "android-multi-device", title: { th: "ใช้งานได้ทั้งมือถือและแท็บเล็ต", en: "Mobile and tablet POS", lo: "ໃຊ້ໄດ້ທັງມືຖື ແລະ ແທັບເລັດ" }, action: "trial" },
  { file: "plans-overview", title: { th: "ภาพรวมระบบและราคา CpiPOS", en: "CpiPOS overview and pricing", lo: "ພາບລວມ ແລະ ລາຄາ CpiPOS" }, action: "pricing" },
  { file: "plans-comparison", title: { th: "เปรียบเทียบแพ็กเกจ CpiPOS", en: "Compare CpiPOS plans", lo: "ປຽບທຽບແພັກເກດ CpiPOS" }, action: "pricing" },
  { file: "marketpos-concept", title: { th: "CPI MarketPOS — แนวคิดผลิตภัณฑ์", en: "CPI MarketPOS — product concept", lo: "CPI MarketPOS — ແນວຄິດຜະລິດຕະພັນ" }, action: "concept" },
] as const;

const translations = {
  th: {
    prev: "ภาพก่อนหน้า", next: "ภาพถัดไป", select: "เลือกภาพโปรโมต CpiPOS",
    full: "เปิดภาพขนาดเต็ม", image: "ภาพ", thaiArtwork: "",
    pricing: "ดูราคาและสิทธิ์ล่าสุด", downloads: "ดาวน์โหลด Android", windows: "ดาวน์โหลด Windows", trial: "ทดลองใช้ฟรี 7 วัน", consult: "ปรึกษาทีม CPI",
    concept: "สอบถามทีม CPI", conceptNote: "ภาพแนวคิดแบรนด์ผลิตภัณฑ์ โปรดสอบถามสถานะการให้บริการก่อนใช้งาน",
  },
  en: {
    prev: "Previous image", next: "Next image", select: "Choose a CpiPOS poster",
    full: "Open full-size image", image: "Image", thaiArtwork: "Promotional artwork in Thai.",
    pricing: "See current plans and prices", downloads: "Download Android", windows: "Download Windows", trial: "Start a free 7-day trial", consult: "Talk to the CPI team",
    concept: "Ask the CPI team", conceptNote: "Product brand concept. Please contact CPI for availability.",
  },
  lo: {
    prev: "ຮູບກ່ອນໜ້າ", next: "ຮູບຖັດໄປ", select: "ເລືອກຮູບໂຄສະນາ CpiPOS",
    full: "ເປີດຮູບຂະໜາດເຕັມ", image: "ຮູບ", thaiArtwork: "ຮູບໂຄສະນາເປັນພາສາໄທ.",
    pricing: "ເບິ່ງແພັກເກດ ແລະ ລາຄາລ່າສຸດ", downloads: "ດາວໂຫຼດ Android", windows: "ດາວໂຫຼດ Windows", trial: "ທົດລອງໃຊ້ຟຣີ 7 ມື້", consult: "ສອບຖາມທີມ CPI",
    concept: "ສອບຖາມທີມ CPI", conceptNote: "ແນວຄິດແບຣນຜະລິດຕະພັນ. ກະລຸນາສອບຖາມການເປີດບໍລິການ.",
  },
} as const;

const routes = {
  trial: "/trial/pos",
  downloads: "/downloads",
  pricing: "/packages/pos",
  concept: "/contact",
} as const;

type Poster = (typeof posters)[number];

function posterActionHref(poster: Poster, consult = false) {
  const isContact = consult || poster.action === "concept";
  const campaign = isContact
    ? poster.action === "concept" ? "cpi_marketpos_concept" : "cpipos_contact"
    : "cpipos_inbound";
  const query = new URLSearchParams({
    utm_source: "website",
    utm_medium: "homepage",
    utm_campaign: campaign,
    utm_content: `poster_${poster.file}`,
  });
  if (isContact) return `${routes.concept}?${query}#contact-form`;
  const hash = poster.action === "downloads" ? poster.file === "windows-retail" ? "#windows" : "#android" : "";
  return `${routes[poster.action]}?${query}${hash}`;
}

const posterUrl = (file: Poster["file"]) =>
  `/product-showcase/posters/${file}.webp`;

export default function PosPosterShowcase() {
  const { lang } = useLang();
  const t = translations[lang];
  const [index, setIndex] = useState(0);
  const selected = posters[index];
  const src = posterUrl(selected.file);
  const change = (step: number) => setIndex((i) => (i + step + posters.length) % posters.length);
  const buttonClass = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-blue-400 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

  return (
    <div id="pos-poster-showcase" className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
      <div className="mx-auto w-full max-w-[540px] min-w-0">
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={t.full + " — " + selected.title[lang]} className="relative block w-full overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white shadow-[0_20px_50px_rgba(30,64,175,0.13)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
          <div id="pos-poster-active" className="relative aspect-[1229/1536] w-full">
            <Image key={src} src={src} alt={selected.title[lang]} fill sizes="(min-width: 640px) 540px, 92vw" className="object-contain" loading="lazy" />
          </div>
        </a>
      </div>

      <div className="mx-auto w-full max-w-[540px] min-w-0">
        <div className="mb-4 flex items-center gap-3">
          <button type="button" data-poster-prev onClick={() => change(-1)} aria-label={t.prev} className={buttonClass}><ArrowRight className="h-5 w-5 rotate-180" aria-hidden="true" /></button>
          <div aria-live="polite" className="min-w-0 flex-1 text-center">
            <h3 className="text-base font-bold leading-snug text-slate-950 sm:text-lg">{selected.title[lang]}</h3>
            <p className="mt-1 text-xs font-medium text-slate-500">{t.image} {index + 1} / {posters.length}</p>
          </div>
          <button type="button" data-poster-next onClick={() => change(1)} aria-label={t.next} className={buttonClass}><ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
        </div>

        <ul aria-label={t.select} className="grid grid-cols-4 gap-2 sm:gap-3">
          {posters.map((poster, i) => (
            <li key={poster.file} className="min-w-0">
              <button type="button" aria-label={poster.title[lang]} aria-pressed={i === index} onClick={() => setIndex(i)} className={`relative block aspect-[1229/1536] w-full overflow-hidden rounded-lg border-2 bg-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${i === index ? "border-blue-600 ring-2 ring-blue-200 shadow-md" : "border-slate-200 hover:border-blue-400"}`}>
                <Image src={posterUrl(poster.file)} alt="" fill loading="lazy" sizes="(min-width: 640px) 135px, 23vw" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>

        {t.thaiArtwork ? <p className="mt-3 text-xs text-slate-500">{t.thaiArtwork}</p> : null}
        {selected.action === "concept" ? <p className="mt-4 text-sm leading-6 text-slate-600">{t.conceptNote}</p> : null}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={posterActionHref(selected)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            {selected.file === "windows-retail" ? t.windows : t[selected.action]} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          {selected.action !== "concept" ? (
            <Link href={posterActionHref(selected, true)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-800 transition hover:border-blue-400 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
              {t.consult} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          ) : null}
          <a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            {t.full} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

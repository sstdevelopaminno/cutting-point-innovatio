import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { getRequestedLocale } from "@/lib/locale";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "CpiPOS Updates & Alerts | อัปเดตและแจ้งเตือน", description: "Official CpiPOS updates, maintenance and security notices", alternates: { canonical: "/updates" } };
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://deejlitaivfnsbwqdugy.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "sb_publishable_nGX5abZtEmd7Ynzyofop1A_caORaUII";
type Category = "general" | "update" | "maintenance" | "security";
type Post = { id: string; title: string; body: string; category: Category; published_at: string; updated_at: string };
const copy = {
 th: { heading: "อัปเดตและแจ้งเตือน", intro: "ศูนย์ข่าวสารทางการ CpiPOS — อัปเดตระบบ แจ้งเหตุขัดข้อง และประกาศด้านความปลอดภัย", back: "ติดต่อเรา", unavailable: "ไม่สามารถโหลดข่าวสารได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง", empty: "ยังไม่มีประกาศสาธารณะ", read: "อ่านรายละเอียด", published: "เผยแพร่", updated: "แก้ไขล่าสุด", categories: { general: "ข่าวสารทั่วไป", update: "อัปเดตระบบ", maintenance: "ปิดปรับปรุง / เหตุขัดข้อง", security: "ความปลอดภัย" } },
 en: { heading: "Updates & alerts", intro: "Official CpiPOS news, software updates, maintenance and security advisories", back: "Contact us", unavailable: "Announcements are temporarily unavailable. Please try again.", empty: "No public announcements yet.", read: "Read details", published: "Published", updated: "Updated", categories: { general: "General", update: "System update", maintenance: "Maintenance / incident", security: "Security" } },
 lo: { heading: "ອັບເດດ ແລະ ແຈ້ງເຕືອນ", intro: "ຂ່າວສານທາງການ CpiPOS", back: "ຕິດຕໍ່ພວກເຮົາ", unavailable: "ບໍ່ສາມາດໂຫຼດຂ່າວສານໄດ້ ກະລຸນາລອງໃໝ່", empty: "ຍັງບໍ່ມີປະກາດ", read: "ອ່ານລາຍລະອຽດ", published: "ເຜີຍແຜ່", updated: "ອັບເດດ", categories: { general: "ຂ່າວສານ", update: "ອັບເດດລະບົບ", maintenance: "ບຳລຸງຮັກສາ", security: "ຄວາມປອດໄພ" } }
} as const;
const colors: Record<Category,string> = { general: "bg-slate-100 text-slate-700", update: "bg-sky-100 text-sky-800", maintenance: "bg-amber-100 text-amber-800", security: "bg-red-100 text-red-800" };
async function loadPublicNews(): Promise<{ posts: Post[]; failed: boolean }> {
  try {
    const db = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(8000) }) } });
    const { data, error } = await db.from("public_platform_news").select("id,title,body,category,published_at,updated_at").lte("published_at",new Date().toISOString()).order("published_at",{ascending:false}).order("id",{ascending:false}).limit(100);
    if (error) throw error;
    return { posts: (data ?? []) as Post[], failed: false };
  } catch { return { posts: [], failed: true }; }
}
export default async function UpdatesPage() {
  const lang = (await getRequestedLocale()) as keyof typeof copy;
  const t = copy[lang] ?? copy.th;
  const { posts, failed } = await loadPublicNews();
  const fmt = new Intl.DateTimeFormat(lang === "th" ? "th-TH" : lang === "lo" ? "lo-LA" : "en-GB", { timeZone:"Asia/Bangkok", dateStyle:"medium", timeStyle:"short" });
  return <main className="min-h-[calc(100dvh-80px)] bg-slate-50 text-slate-900">
    <section className="bg-[#0c162a] px-5 py-12 text-white sm:py-16"><div className="mx-auto max-w-5xl"><span className="text-xs font-bold tracking-[.2em] text-sky-300">CpiPOS · OFFICIAL NEWS</span><h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{t.heading}</h1><p className="mt-4 max-w-3xl text-slate-300">{t.intro}</p></div></section>
    <section className="mx-auto max-w-5xl space-y-4 px-5 py-8" aria-label={t.heading}>
      <div className="flex flex-wrap gap-2">{Object.keys(t.categories).map(key => <span key={key} className={"rounded-full px-3 py-1 text-xs font-bold "+colors[key as Category]}>{t.categories[key as Category]}</span>)}</div>
      {failed ? <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-900">{t.unavailable}</p> : posts.length === 0 ? <p className="rounded-xl border bg-white p-8 text-center text-slate-600">{t.empty}</p> : posts.map((post,index) => <article key={post.id} id={post.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center gap-2"><span className={"rounded-full px-3 py-1 text-xs font-bold "+(colors[post.category] ?? colors.general)}>{t.categories[post.category] ?? t.categories.general}</span><time dateTime={post.published_at} className="text-xs text-slate-500">{t.published} {fmt.format(new Date(post.published_at))} (ICT)</time></div>
        <h2 className="mt-3 break-words text-xl font-extrabold sm:text-2xl">{post.title}</h2>
        <details open={index === 0} className="mt-3"><summary className="cursor-pointer font-semibold text-blue-700">{t.read}</summary><p className="mt-4 whitespace-pre-wrap break-words leading-8 text-slate-700">{post.body}</p></details>
        {post.updated_at !== post.published_at ? <p className="mt-4 text-xs text-slate-500">{t.updated} {fmt.format(new Date(post.updated_at))} (ICT)</p> : null}
      </article>)}
      <Link href="/contact" className="inline-flex rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-800 hover:bg-slate-100">{t.back}</Link>
    </section>
  </main>;
}

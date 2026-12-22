import type { Metadata } from "next";
import ContactPageClient from "@/app/contact/ContactPageClient";
import StructuredData from "@/components/StructuredData";
import { getRequestedLocale } from "@/lib/locale";

const SITE_URL = "https://www.cuttingpointinnovation.com";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestedLocale();
  const baseUrl = SITE_URL.replace(/\/+$/, "");

  const title =
    locale === "th"
      ? "ติดต่อทีม CpiPOS | โทร LINE และ Facebook"
      : locale === "lo" ? "ຕິດຕໍ່ CpiPOS | CUTTING POINT INNOVATION" : "Contact CpiPOS | CUTTING POINT INNOVATION";
  const description =
    locale === "th"
      ? "ติดต่อทีม CpiPOS และ CUTTING POINT INNOVATION ผ่านโทรศัพท์ LINE OA Facebook อีเมล Google Maps หรือแบบฟอร์มออนไลน์ เพื่อสอบถามระบบ POS งานบริการซอฟต์แวร์ และความร่วมมือทางธุรกิจ"
      : locale === "lo" ? "ຕິດຕໍ່ທີມ CPI ເລື່ອງ CpiPOS, ບໍລິການ ແລະການຮ່ວມທຸລະກິດ ຜ່ານໂທລະສັບ, LINE ຫຼືແບບຟອມ." : "Contact CUTTING POINT INNOVATION for CpiPOS, business partnerships and software services via phone, LINE, email or contact form.";

  return {
    metadataBase: new URL(baseUrl),
    title: { absolute: title },
    description,
    alternates: { canonical: "/contact" },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/contact`,
      type: "website",
      images: [{ url: "/product-showcase/service-pos.png", alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/product-showcase/service-pos.png"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ utm_campaign?: string | string[]; utm_content?: string | string[] }> }) {
  const locale = await getRequestedLocale();
  const baseUrl = SITE_URL.replace(/\/+$/, "");

  const params = await searchParams;
  const initialTopic = params.utm_campaign === "cpi_partnership" ? "partnership" : params.utm_campaign === "cpipos_custom" ? "restaurant" : params.utm_campaign === "cpipos_contact" ? "pos" : "general";

  return (
    <>
      <StructuredData
        locale={locale}
        breadcrumbs={[
          { name: locale === "th" ? "หน้าแรก" : locale === "lo" ? "ໜ້າຫຼັກ" : "Home", item: `${baseUrl}/` },
          { name: locale === "th" ? "ติดต่อ" : locale === "lo" ? "ຕິດຕໍ່" : "Contact", item: `${baseUrl}/contact` },
        ]}
      />
      <ContactPageClient key={initialTopic} initialTopic={initialTopic} />
    </>
  );
}


import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { getRequestedLocale, type Locale } from "@/lib/locale";
import { retailFieldPhotos } from "@/lib/retail-field-stories";

const homeMetadata: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  th: {
    title: "CpiPOS ระบบ POS ค้าปลีก–ค้าส่ง และซอฟต์แวร์ | Cutting Point Innovation",
    description: "บริษัท คัตติ้ง พอยท์ อินโนเวชั่น จำกัด ผู้พัฒนา CpiPOS สำหรับค้าปลีก ค้าส่ง ร้านอาหาร และร้านรับซื้อของเก่า รองรับอุปกรณ์ Android และ Windows ที่เข้ากันได้ พร้อมบริการพัฒนาระบบและเว็บไซต์ ชมผลงานจริงและปรึกษาทีมงาน",
    ogLocale: "th_TH",
  },
  en: {
    title: "Cutting Point Innovation | CpiPOS & business software",
    description: "CpiPOS for retail, wholesale, restaurants and recycling, on compatible Android and Windows devices, alongside website and custom software development. Explore our real on-site work and talk to our team.",
    ogLocale: "en_US",
  },
  lo: {
    title: "Cutting Point Innovation | CpiPOS ແລະຊອບແວທຸລະກິດ",
    description: "ລະບົບ CpiPOS ສຳລັບຂາຍຍ່ອຍ ຂາຍສົ່ງ ຮ້ານອາຫານ ແລະຣີໄຊເຄິນ ພ້ອມບໍລິການພັດທະນາເວັບໄຊແລະຊອບແວ.",
    ogLocale: "lo_LA",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestedLocale();
  const meta = homeMetadata[lang];
  const photo = retailFieldPhotos[0];
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: "/" },
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: meta.ogLocale,
      alternateLocale: Object.values(homeMetadata).map((item) => item.ogLocale).filter((locale) => locale !== meta.ogLocale),
      url: "/",
      type: "website",
      siteName: "CUTTING POINT INNOVATION",
      images: [{ url: photo.src, width: 1536, height: 864, alt: photo.caption[lang] }],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [photo.src] },
  };
}

export default function Page() {
  return <HomePage />;
}

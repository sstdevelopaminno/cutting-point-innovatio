import type { Locale } from "@/lib/locale";

export type FieldPhoto = {
  src: string;
  caption: Record<Locale, string>;
};

const retailPhoto = (file: string, th: string, en: string, lo: string): FieldPhoto => ({
  src: `/pos-installations/retail-field/${file}.webp`,
  caption: { th, en, lo },
});

// Owner-supplied on-site photographs; only privacy-reviewed public copies.
export const retailFieldPhotos = [
  retailPhoto("mobile-stock", "ตรวจสอบรายการสินค้าด้วยแท็บเล็ตหน้าชั้นสินค้า", "Checking product lists on a tablet in the store", "ກວດລາຍການສິນຄ້າດ້ວຍແທັບເລັດຢູ່ໜ້າຊັ້ນສິນຄ້າ"),
  retailPhoto("pos-terminal", "เครื่อง POS และจอแสดงผลที่เคาน์เตอร์ค้าปลีก–ค้าส่ง", "POS terminal and display at a retail and wholesale counter", "ເຄື່ອງ POS ແລະຈໍສະແດງຜົນຢູ່ເຄົາເຕີຂາຍຍ່ອຍ–ຂາຍສົ່ງ"),
  retailPhoto("team-guidance", "ทีมงานช่วยแนะนำการใช้งาน ณ หน้างาน", "Hands-on guidance from our team on site", "ທີມງານແນະນຳການໃຊ້ງານຢູ່ໜ້າງານ"),
  retailPhoto("inventory-workflow", "ลงพื้นที่จัดการรายการสินค้าในพื้นที่จัดเก็บ", "On-site product catalog work in the storage area", "ລົງພື້ນທີ່ຈັດການລາຍການສິນຄ້າໃນພື້ນທີ່ເກັບສິນຄ້າ"),
  retailPhoto("tablet-catalog", "ใช้งานรายการสินค้าบนแท็บเล็ต", "Working with the product catalog on a tablet", "ໃຊ້ລາຍການສິນຄ້າໃນແທັບເລັດ"),
  retailPhoto("team-stock-check", "ทีมงานตรวจสอบสินค้าในพื้นที่จัดเก็บ", "Our team checking products in the storage area", "ທີມງານກວດສິນຄ້າໃນພື້ນທີ່ເກັບສິນຄ້າ"),
  retailPhoto("store-aisle", "บรรยากาศตรวจสอบสินค้าภายในร้าน", "Product checks in the store aisle", "ບັນຍາກາດການກວດສິນຄ້າໃນຮ້ານ"),
  retailPhoto("checkout-01", "มุมเคาน์เตอร์และอุปกรณ์หน้าร้าน", "Checkout counter and store equipment", "ເຄົາເຕີຊຳລະເງິນແລະອຸປະກອນໜ້າຮ້ານ"),
  retailPhoto("checkout-02", "บรรยากาศภายในร้านค้าปลีก–ค้าส่ง", "Inside a retail and wholesale store", "ບັນຍາກາດພາຍໃນຮ້ານຂາຍຍ່ອຍ–ຂາຍສົ່ງ"),
  retailPhoto("checkout-03", "จุดขายหน้าร้านและชั้นจัดแสดงสินค้า", "Checkout point and product shelving", "ຈຸດຂາຍໜ້າຮ້ານແລະຊັ້ນວາງສິນຄ້າ"),
] as const;

export const featuredRetailPhotos = retailFieldPhotos.slice(0, 3);

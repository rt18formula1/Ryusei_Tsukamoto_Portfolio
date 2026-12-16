import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "ar",
  title: "الروابط | معرض أعمال Ryusei Tsukamoto",
  description: "الملف الشخصي وسجل الأنشطة والمشاريع والروابط الخارجية لـ Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";

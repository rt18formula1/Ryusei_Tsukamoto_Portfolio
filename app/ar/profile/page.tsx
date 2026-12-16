import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "ar",
  title: "الملف الشخصي | معرض أعمال Ryusei Tsukamoto",
  description: "الملف الشخصي وسجل الأنشطة وأهم الخدمات والأعمال المنشورة والهويات العامة وروابط التواصل الاجتماعي لـ Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";

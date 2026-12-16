import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ar",
  title: "معرض الأعمال | Ryusei Tsukamoto",
  description: "مشاريع التطوير والرسوم والأعمال الموسيقية لـ Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";

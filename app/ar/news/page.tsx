import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "ar",
  title: "الأخبار | معرض أعمال Ryusei Tsukamoto",
  description: "أخبار ومقالات عن أنشطة Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";

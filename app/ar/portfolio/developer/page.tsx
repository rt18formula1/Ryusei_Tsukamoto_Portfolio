import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "ar",
  title: "المطوّر | معرض أعمال Ryusei Tsukamoto",
  description: "تطوير الويب باسم rt18.dev: تطبيقات الويب والأدوات والأتمتة.",
});

export { default } from "@/app/portfolio/developer/page";

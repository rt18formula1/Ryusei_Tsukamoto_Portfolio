import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "zh",
  title: "作品集 | 塚本隆正",
  description: "塚本隆正的开发项目、插画与音乐作品。",
});

export { default } from "@/app/portfolio/page";

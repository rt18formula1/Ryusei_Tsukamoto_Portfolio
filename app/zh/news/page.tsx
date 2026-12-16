import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "zh",
  title: "新闻 | 塚本隆正作品集",
  description: "关于塚本隆正活动的新闻与文章。",
});

export { default } from "@/app/news/page";

import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";

export const metadata = localizedMetadata({
  path: "/links",
  language: "zh",
  title: "链接 | 塚本隆正作品集",
  description: "塚本隆正的个人简介、活动经历、项目与外部链接。",
});

export { default } from "@/app/links/page";

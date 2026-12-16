import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";

export const metadata = localizedMetadata({
  path: "/profile",
  language: "zh",
  title: "个人简介 | 塚本隆正作品集",
  description: "塚本隆正的个人简介、活动经历、主要公开服务与作品、活动名义及社交链接。",
});

export { default } from "@/app/profile/page";

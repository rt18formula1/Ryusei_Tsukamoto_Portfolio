import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "zh",
  title: "F1 数据库 | 塚本隆正作品集",
  description: "包含赛程、比赛结果、车手与车队信息的一级方程式（F1）数据库。",
});

export { default } from "@/app/f1-database/page";

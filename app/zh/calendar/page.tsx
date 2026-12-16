import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "zh",
  title: "日历 | 塚本隆正作品集",
  description: "塚本隆正的日程与活动日历。",
});

export { default } from "@/app/calendar/page";

import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "zh",
  title: "结账 | 商店 | 塚本隆正作品集",
  description: "完成您的购买。",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

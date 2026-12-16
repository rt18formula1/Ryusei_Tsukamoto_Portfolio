import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout/success",
  language: "zh",
  title: "感谢您的订购 | 商店 | 塚本隆正作品集",
  description: "您的订单已收到。",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/success/page";

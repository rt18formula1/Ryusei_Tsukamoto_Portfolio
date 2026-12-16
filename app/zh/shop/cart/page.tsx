import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "zh",
  title: "购物车 | 商店 | 塚本隆正作品集",
  description: "您的商店购物车。",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

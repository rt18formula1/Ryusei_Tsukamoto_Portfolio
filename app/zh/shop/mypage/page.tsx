import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "zh",
  title: "我的页面 | 商店 | 塚本隆正作品集",
  description: "查看您的订单与委托状态。",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

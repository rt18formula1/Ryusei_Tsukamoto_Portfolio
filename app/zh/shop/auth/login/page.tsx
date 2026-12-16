import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "zh",
  title: "登录 | 商店 | 塚本隆正作品集",
  description: "登录商店。",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

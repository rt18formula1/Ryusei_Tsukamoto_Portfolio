import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "zh",
  title: "注册 | 商店 | 塚本隆正作品集",
  description: "创建商店账户。",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";

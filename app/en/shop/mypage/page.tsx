import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "en",
  title: "My Page | Shop | Ryusei Tsukamoto Portfolio",
  description: "View your orders and commission status.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "ko",
  title: "장바구니 | 숍 | 츠카모토 류세이 포트폴리오",
  description: "숍 장바구니.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

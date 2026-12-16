import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "ko",
  title: "결제 | 숍 | 츠카모토 류세이 포트폴리오",
  description: "구매 완료하기.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

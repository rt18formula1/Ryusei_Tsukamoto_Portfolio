import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "sv",
  title: "Mitt konto | Butik | Portfolio Ryusei Tsukamoto",
  description: "Kontrollera statusen för dina beställningar.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

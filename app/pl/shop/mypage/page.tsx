import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "pl",
  title: "Moje konto | Sklep | Portfolio Ryusei Tsukamoto",
  description: "Sprawdź status swoich zamówień.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

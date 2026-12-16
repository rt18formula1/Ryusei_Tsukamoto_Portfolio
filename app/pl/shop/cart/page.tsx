import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "pl",
  title: "Koszyk | Sklep | Portfolio Ryusei Tsukamoto",
  description: "Koszyk sklepowy.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

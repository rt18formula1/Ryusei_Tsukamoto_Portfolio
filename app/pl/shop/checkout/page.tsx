import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "pl",
  title: "Finalizacja zakupu | Sklep | Portfolio Ryusei Tsukamoto",
  description: "Dokończ zakup.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

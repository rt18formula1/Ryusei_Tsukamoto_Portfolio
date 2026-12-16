import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "fr",
  title: "Paiement | Boutique | Portfolio de Ryusei Tsukamoto",
  description: "Finalisez votre achat.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

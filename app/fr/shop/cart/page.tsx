import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "fr",
  title: "Panier | Boutique | Portfolio de Ryusei Tsukamoto",
  description: "Panier de la boutique.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

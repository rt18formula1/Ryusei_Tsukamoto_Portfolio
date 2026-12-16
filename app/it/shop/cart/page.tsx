import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "it",
  title: "Carrello | Shop | Portfolio di Ryusei Tsukamoto",
  description: "Carrello dello shop.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

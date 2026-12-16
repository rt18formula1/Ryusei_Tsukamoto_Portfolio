import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "de",
  title: "Warenkorb | Shop | Portfolio von Ryusei Tsukamoto",
  description: "Warenkorb des Shops.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

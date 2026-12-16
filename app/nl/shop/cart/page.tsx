import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "nl",
  title: "Winkelwagen | Winkel | Portfolio van Ryusei Tsukamoto",
  description: "Winkelwagen van de winkel.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

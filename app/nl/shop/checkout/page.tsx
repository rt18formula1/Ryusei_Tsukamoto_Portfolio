import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "nl",
  title: "Afrekenen | Winkel | Portfolio van Ryusei Tsukamoto",
  description: "Rond de aankoop af.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

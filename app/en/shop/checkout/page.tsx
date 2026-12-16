import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "en",
  title: "Checkout | Shop | Ryusei Tsukamoto Portfolio",
  description: "Complete your purchase.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

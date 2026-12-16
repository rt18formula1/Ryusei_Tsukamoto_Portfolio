import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "de",
  title: "Zahlung | Shop | Portfolio von Ryusei Tsukamoto",
  description: "Schließen Sie Ihren Kauf ab.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

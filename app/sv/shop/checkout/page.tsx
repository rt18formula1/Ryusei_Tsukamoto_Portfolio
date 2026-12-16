import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "sv",
  title: "Kassa | Butik | Portfolio Ryusei Tsukamoto",
  description: "Slutför ditt köp.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

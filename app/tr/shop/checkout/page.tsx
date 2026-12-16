import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "tr",
  title: "Ödeme | Mağaza | Ryusei Tsukamoto Portföyü",
  description: "Satın almayı tamamlayın.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

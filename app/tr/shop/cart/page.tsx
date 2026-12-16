import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "tr",
  title: "Sepet | Mağaza | Ryusei Tsukamoto Portföyü",
  description: "Mağaza sepeti.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

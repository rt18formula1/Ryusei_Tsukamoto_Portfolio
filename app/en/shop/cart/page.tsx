import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "en",
  title: "Cart | Shop | Ryusei Tsukamoto Portfolio",
  description: "Your shop cart.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

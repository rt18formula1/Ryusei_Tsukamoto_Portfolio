import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "sv",
  title: "Varukorg | Butik | Portfolio Ryusei Tsukamoto",
  description: "Butikens varukorg.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

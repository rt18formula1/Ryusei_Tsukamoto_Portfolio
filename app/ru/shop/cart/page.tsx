import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "ru",
  title: "Корзина | Магазин | Портфолио Ryusei Tsukamoto",
  description: "Корзина магазина.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

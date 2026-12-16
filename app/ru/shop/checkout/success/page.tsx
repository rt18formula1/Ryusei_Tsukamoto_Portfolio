import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout/success",
  language: "ru",
  title: "Спасибо за заказ | Магазин | Портфолио Ryusei Tsukamoto",
  description: "Ваш заказ получен.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/success/page";

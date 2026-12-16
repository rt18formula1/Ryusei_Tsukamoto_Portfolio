import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "ru",
  title: "Оформление заказа | Магазин | Портфолио Ryusei Tsukamoto",
  description: "Завершите покупку.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";

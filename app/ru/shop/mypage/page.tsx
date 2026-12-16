import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "ru",
  title: "Моя страница | Магазин | Портфолио Ryusei Tsukamoto",
  description: "Проверьте статус ваших заказов.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

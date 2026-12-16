import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "ru",
  title: "Регистрация | Магазин | Портфолио Ryusei Tsukamoto",
  description: "Создайте аккаунт в магазине.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";

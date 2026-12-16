import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "ru",
  title: "Вход | Магазин | Портфолио Ryusei Tsukamoto",
  description: "Войдите в магазин.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

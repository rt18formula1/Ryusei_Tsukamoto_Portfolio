import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "pl",
  title: "Zaloguj się | Sklep | Portfolio Ryusei Tsukamoto",
  description: "Zaloguj się do sklepu.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

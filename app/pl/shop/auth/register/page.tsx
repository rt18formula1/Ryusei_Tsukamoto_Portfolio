import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "pl",
  title: "Zarejestruj się | Sklep | Portfolio Ryusei Tsukamoto",
  description: "Utwórz konto w sklepie.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";

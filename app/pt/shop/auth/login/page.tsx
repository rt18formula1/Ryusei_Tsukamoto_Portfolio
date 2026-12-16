import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "pt",
  title: "Entrar | Loja | Portfólio de Ryusei Tsukamoto",
  description: "Entre na loja.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

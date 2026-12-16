import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "pt",
  title: "Cadastro | Loja | Portfólio de Ryusei Tsukamoto",
  description: "Crie uma conta na loja.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";

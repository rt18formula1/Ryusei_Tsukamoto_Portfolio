import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "fr",
  title: "Se connecter | Boutique | Portfolio de Ryusei Tsukamoto",
  description: "Connectez-vous à la boutique.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

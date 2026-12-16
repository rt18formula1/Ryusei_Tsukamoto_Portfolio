import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "es",
  title: "Iniciar sesión | Tienda | Portafolio de Ryusei Tsukamoto",
  description: "Inicia sesión en la tienda.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

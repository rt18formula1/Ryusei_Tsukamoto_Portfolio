import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "es",
  title: "Registro | Tienda | Portafolio de Ryusei Tsukamoto",
  description: "Crea una cuenta en la tienda.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";

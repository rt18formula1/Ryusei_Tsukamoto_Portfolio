import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "es",
  title: "Carrito | Tienda | Portafolio de Ryusei Tsukamoto",
  description: "Carrito de la tienda.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

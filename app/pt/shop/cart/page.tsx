import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "pt",
  title: "Carrinho | Loja | Portfólio de Ryusei Tsukamoto",
  description: "Carrinho da loja.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";

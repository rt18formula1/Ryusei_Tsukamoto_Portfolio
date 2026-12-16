import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "pt",
  title: "Minha página | Loja | Portfólio de Ryusei Tsukamoto",
  description: "Verifique o estado dos seus pedidos.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

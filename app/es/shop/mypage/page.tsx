import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "es",
  title: "Mi página | Tienda | Portafolio de Ryusei Tsukamoto",
  description: "Consulta el estado de tus pedidos y encargos.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

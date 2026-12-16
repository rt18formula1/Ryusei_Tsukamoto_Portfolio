import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "nl",
  title: "Mijn pagina | Winkel | Portfolio van Ryusei Tsukamoto",
  description: "Controleer de status van je bestellingen.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

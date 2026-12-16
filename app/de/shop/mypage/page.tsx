import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "de",
  title: "Mein Konto | Shop | Portfolio von Ryusei Tsukamoto",
  description: "Prüfen Sie den Status Ihrer Bestellungen.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";

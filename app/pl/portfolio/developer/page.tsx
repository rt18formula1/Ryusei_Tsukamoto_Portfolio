import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "pl",
  title: "Programista | Portfolio Ryusei Tsukamoto",
  description: "Tworzenie stron internetowych jako rt18.dev: aplikacje internetowe, narzędzia i automatyzacja.",
});

export { default } from "@/app/portfolio/developer/page";

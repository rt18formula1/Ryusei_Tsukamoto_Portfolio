import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "pl",
  title: "Linki | Portfolio Ryusei Tsukamoto",
  description: "Profil, historia aktywności, projekty i linki zewnętrzne Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";

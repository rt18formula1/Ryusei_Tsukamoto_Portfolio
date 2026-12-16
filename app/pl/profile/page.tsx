import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "pl",
  title: "Profil | Portfolio Ryusei Tsukamoto",
  description: "Profil Ryusei Tsukamoto, historia aktywności, główne opublikowane usługi i prace, publiczne tożsamości oraz linki do mediów społecznościowych.",
});

export { default } from "@/app/profile/page";

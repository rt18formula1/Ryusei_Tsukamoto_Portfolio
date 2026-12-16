import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "sv",
  title: "Profil | Portfolio Ryusei Tsukamoto",
  description: "Profil för Ryusei Tsukamoto, aktivitetshistorik, viktiga publicerade tjänster och verk, offentliga identiteter samt länkar till sociala medier.",
});

export { default } from "@/app/profile/page";

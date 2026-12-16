import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "de",
  title: "Profil | Portfolio von Ryusei Tsukamoto",
  description: "Profil, Aktivitätsverlauf, wichtigste veröffentlichte Dienste und Werke, öffentliche Identitäten und Social-Media-Links von Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";

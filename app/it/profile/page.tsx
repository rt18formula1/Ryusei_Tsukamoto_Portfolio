import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "it",
  title: "Profilo | Portfolio di Ryusei Tsukamoto",
  description: "Profilo, cronologia delle attività, principali servizi e opere pubblicati, identità pubbliche e link social di Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";

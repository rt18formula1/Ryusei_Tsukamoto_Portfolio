import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "it",
  title: "Link | Portfolio di Ryusei Tsukamoto",
  description: "Profilo, cronologia delle attività, progetti e link esterni di Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";

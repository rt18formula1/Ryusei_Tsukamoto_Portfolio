import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "nl",
  title: "Profiel | Portfolio van Ryusei Tsukamoto",
  description: "Profiel, activiteitengeschiedenis, belangrijkste gepubliceerde diensten en werken, openbare identiteiten en sociale links van Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";

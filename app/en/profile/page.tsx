import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";

export const metadata = localizedMetadata({
  path: "/profile",
  language: "en",
  title: "Profile | Ryusei Tsukamoto Portfolio",
  description: "Profile, activity history, major published services and works, public identities, and social links of Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";

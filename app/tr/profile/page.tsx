import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "tr",
  title: "Profil | Ryusei Tsukamoto Portföyü",
  description: "Ryusei Tsukamoto'nun profili, faaliyet geçmişi, başlıca yayımlanan servisleri ve çalışmaları, açık kimlikleri ve sosyal medya bağlantıları.",
});

export { default } from "@/app/profile/page";

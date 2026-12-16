import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "tr",
  title: "Bağlantılar | Ryusei Tsukamoto Portföyü",
  description: "Ryusei Tsukamoto'nun profili, faaliyet geçmişi, projeleri ve dış bağlantıları.",
});

export { default } from "@/app/links/page";

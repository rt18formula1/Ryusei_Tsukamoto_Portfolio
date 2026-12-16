import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "tr",
  title: "Haberler | Ryusei Tsukamoto Portföyü",
  description: "Ryusei Tsukamoto'nun faaliyetleri hakkında haberler ve yazılar.",
});

export { default } from "@/app/news/page";

import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "pl",
  title: "Aktualności | Portfolio Ryusei Tsukamoto",
  description: "Aktualności i artykuły o działalności Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";

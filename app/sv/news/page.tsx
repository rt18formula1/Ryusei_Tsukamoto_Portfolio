import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "sv",
  title: "Nyheter | Portfolio Ryusei Tsukamoto",
  description: "Nyheter och artiklar om Ryusei Tsukamotos verksamhet.",
});

export { default } from "@/app/news/page";

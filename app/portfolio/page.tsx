import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ja",
  title: "ポートフォリオ｜塚本隆正（Ryusei Tsukamoto）",
  description: "塚本隆正の開発プロジェクト、イラスト、音楽などの制作物一覧です。",
});
import PortfolioPageClient from "@/components/portfolio-page-client";
import { getAlbumsByType, getPortfolioAlbumsMapping, getPortfolioList } from "@/lib/supabase-queries";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function PortfolioPage() {
  const [portfolio, albums, mapping] = await Promise.all([getPortfolioList(), getAlbumsByType("portfolio"), getPortfolioAlbumsMapping()]);
  return <PortfolioPageClient portfolio={portfolio} albums={albums} mapping={mapping} />;
}

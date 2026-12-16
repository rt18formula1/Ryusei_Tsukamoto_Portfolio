import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/news",
  language: "ja",
  title: "ニュース｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "塚本隆正の活動に関するお知らせと記事の一覧です。",
});
import NewsPageClient from "@/components/news-page-client";
import { getNewsAlbumsMapping, getNewsList, getAlbumsByType } from "@/lib/supabase-queries";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function NewsPage() {
  const [news, albums, mapping] = await Promise.all([
    getNewsList(),
    getAlbumsByType("backnumber"),
    getNewsAlbumsMapping(),
  ]);

  return <NewsPageClient news={news} albums={albums} mapping={mapping} />;
}

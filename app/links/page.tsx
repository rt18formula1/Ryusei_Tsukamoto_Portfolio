import { LinktreePageClient } from "@/components/linktree/linktree-page-client";
import { getLinktreeLinks } from "@/lib/linktree-queries";

import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/links",
  language: "ja",
  title: "リンク一覧｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "塚本隆正（Ryusei Tsukamoto）のプロフィール、活動歴、プロジェクト、外部リンク。",
});

export const dynamic = "force-dynamic";

export default async function LinksPage() {
  return <LinktreePageClient links={await getLinktreeLinks()} />;
}

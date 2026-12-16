import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/profile",
  language: "ja",
  title: "プロフィール｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "塚本隆正（Ryusei Tsukamoto）のプロフィール、活動歴、主要な公開サービス・制作物、活動名と役割、SNSリンク。",
});
import { ProfilePageClient } from "@/components/profile/profile-page-client";
import { getLinktreeLinks } from "@/lib/linktree-queries";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  return <ProfilePageClient links={await getLinktreeLinks()} />;
}

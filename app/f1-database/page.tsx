import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "ja",
  title: "F1データベース｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "Formula 1のスケジュール、レース結果、ドライバー、チームのデータベースです。",
});
import F1JolpicaClient from "@/components/f1-jolpica-client";
import F1DatabaseRoundModal from "@/components/f1-database-round-modal";

export default function F1DatabasePage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <F1JolpicaClient />
    </div>
  );
}

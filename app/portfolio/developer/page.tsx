import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "ja",
  title: "Developer｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "rt18.devとしてのWeb開発活動。Webアプリケーション、ツール、オートメーションの制作記録です。",
});
import { notFound } from "next/navigation";
import { DisciplineActivitiesClient } from "@/components/discipline/discipline-activities-client";
import { getDiscipline } from "@/lib/portfolio-hierarchy";

export const dynamic = "force-dynamic";

export default function DeveloperDisciplinePage() {
  const discipline = getDiscipline("developer");
  if (!discipline) notFound();
  return <DisciplineActivitiesClient discipline={discipline} />;
}

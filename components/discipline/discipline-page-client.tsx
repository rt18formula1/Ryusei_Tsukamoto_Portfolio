"use client";

import { DisciplineId } from "@/types/portfolio-map";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  getDiscipline,
  buildBreadcrumbs,
} from "@/lib/portfolio-hierarchy";
import { HierarchyBreadcrumb } from "@/components/portfolio/hierarchy-breadcrumb";
import { DisciplineActivitiesClient } from "@/components/discipline/discipline-activities-client";
import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

interface DisciplinePageClientProps {
  disciplineId: DisciplineId;
}

export function DisciplinePageClient({ disciplineId }: DisciplinePageClientProps) {
  const { language, localize } = useLanguage();
  const discipline = getDiscipline(disciplineId);

  if (!discipline) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-500">{language === "zh" ? "未找到该领域" : language === "ko" ? "분야를 찾을 수 없습니다" : language === "es" ? "Disciplina no encontrada" : language === "fr" ? "Discipline introuvable" : language === "de" ? "Disziplin nicht gefunden" : language === "it" ? "Disciplina non trovata" : language === "pt" ? "Disciplina não encontrada" : language === "nl" ? "Discipline niet gevonden" : language === "ar" ? "المجال غير موجود" : language === "ru" ? "Направление не найдено"  : language === "tr" ? "Alan bulunamadı" : language === "pl" ? "Nie znaleziono dziedziny" : language === "sv" ? "Området hittades inte": "Discipline not found"}</p>
      </div>
    );
  }

  // Developer (and any discipline with activities) uses shared hierarchy UI
  if (discipline.activities.length > 0) {
    return <DisciplineActivitiesClient discipline={discipline} />;
  }

  const breadcrumbs = buildBreadcrumbs({ discipline });

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-black/10 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <HierarchyBreadcrumb items={breadcrumbs} />
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Link
              href={localize("/")}
              className="text-[10px] font-bold uppercase tracking-widest bg-black text-white rounded-full px-4 py-2 hover:bg-gray-800 transition-all"
            >
              Home
            </Link>
          </div>
        </div>
      </nav>

      <div className="border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12 max-w-6xl">
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: discipline.color }}
            />
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              {discipline.name}
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl text-lg">{discipline.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12 max-w-6xl">
        <div className="text-center py-20">
          <p className="text-gray-500">{language === "zh" ? `${discipline.name} 内容即将推出。` : language === "ko" ? `${discipline.name} 콘텐츠는 준비 중입니다.` : language === "es" ? `El contenido de ${discipline.name} estará disponible próximamente.` : language === "fr" ? `Le contenu de ${discipline.name} sera bientôt disponible.` : language === "de" ? `Inhalte zu ${discipline.name} sind bald verfügbar.` : language === "it" ? `I contenuti di ${discipline.name} saranno presto disponibili.` : language === "pt" ? `Os conteúdos de ${discipline.name} estarão disponíveis em breve.` : language === "nl" ? `De inhoud van ${discipline.name} is binnenkort beschikbaar.` : language === "ar" ? `محتوى ${discipline.name} سيتوفر قريبًا.` : language === "ru" ? `Материалы ${discipline.name} скоро появятся.`  : language === "tr" ? `${discipline.name} içerikleri yakında geliyor.` : language === "pl" ? `Treści ${discipline.name} pojawią się wkrótce.` : language === "sv" ? `Innehåll om ${discipline.name} kommer snart.`: `${discipline.name} content is coming soon.`}</p>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

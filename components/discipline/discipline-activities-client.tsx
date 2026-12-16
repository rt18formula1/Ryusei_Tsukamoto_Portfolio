"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/providers/language-provider";
import type { Discipline } from "@/types/portfolio-hierarchy";
import { activityHref, buildBreadcrumbs } from "@/lib/portfolio-hierarchy";
import { HierarchyBreadcrumb } from "@/components/portfolio/hierarchy-breadcrumb";
import { SiteFooter } from "@/components/site-footer";

interface DisciplineActivitiesClientProps {
  discipline: Discipline;
}

export function DisciplineActivitiesClient({ discipline }: DisciplineActivitiesClientProps) {
  const { language, localize } = useLanguage();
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
        {discipline.activities.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">{language === "zh" ? `${discipline.name} 内容即将推出。` : language === "ko" ? `${discipline.name} 콘텐츠는 준비 중입니다.` : language === "es" ? `El contenido de ${discipline.name} estará disponible próximamente.` : language === "fr" ? `Le contenu de ${discipline.name} sera bientôt disponible.` : language === "de" ? `Inhalte zu ${discipline.name} sind bald verfügbar.` : language === "it" ? `I contenuti di ${discipline.name} saranno presto disponibili.` : language === "pt" ? `Os conteúdos de ${discipline.name} estarão disponíveis em breve.` : language === "nl" ? `De inhoud van ${discipline.name} is binnenkort beschikbaar.` : language === "ar" ? `محتوى ${discipline.name} سيتوفر قريبًا.` : language === "ru" ? `Материалы ${discipline.name} скоро появятся.`  : language === "tr" ? `${discipline.name} içerikleri yakında geliyor.` : language === "pl" ? `Treści ${discipline.name} pojawią się wkrótce.` : language === "sv" ? `Innehåll om ${discipline.name} kommer snart.`: `${discipline.name} content is coming soon.`}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">
              {language === "zh" ? "活动" : language === "ko" ? "활동" : language === "es" ? "Actividades" : language === "fr" ? "Activités" : language === "de" ? "Aktivitäten" : language === "it" ? "Attività" : language === "pt" ? "Atividades" : language === "nl" ? "Activiteiten" : language === "ar" ? "الأنشطة" : language === "ru" ? "Виды деятельности"  : language === "tr" ? "Faaliyetler" : language === "pl" ? "Aktywności" : language === "sv" ? "Aktiviteter": "Activities"}
            </h2>
            {discipline.activities.map((activity) => (
              <Link
                key={activity.id}
                href={localize(activityHref(discipline.id, activity.slug))}
                className="block group border border-black/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-black/30 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black tracking-tight group-hover:text-blue-600 transition-colors">
                      {activity.name}
                    </h3>
                    {activity.description && (
                      <p className="mt-2 text-sm text-gray-600 max-w-2xl">
                        {activity.description}
                      </p>
                    )}
                    <p className="mt-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400">
                      {activity.contents.length > 0
                        ? language === "zh" ? `${activity.contents.length} 项` : language === "ko" ? `${activity.contents.length}개` : language === "es" ? `${activity.contents.length} elemento${activity.contents.length === 1 ? "" : "s"}` : language === "fr" ? `${activity.contents.length} élément${activity.contents.length === 1 ? "" : "s"}` : language === "de" ? `${activity.contents.length} Element${activity.contents.length === 1 ? "" : "e"}` : language === "it" ? `${activity.contents.length} element${activity.contents.length === 1 ? "o" : "i"}` : language === "pt" ? `${activity.contents.length} ${activity.contents.length === 1 ? "item" : "itens"}` : language === "nl" ? `${activity.contents.length} ${activity.contents.length === 1 ? "item" : "items"}` : language === "ar" ? `${activity.contents.length} عنصر` : language === "ru" ? `Элементов: ${activity.contents.length}`  : language === "tr" ? `${activity.contents.length} öğe` : language === "pl" ? `Liczba elementów: ${activity.contents.length}` : language === "sv" ? `Antal objekt: ${activity.contents.length}`: `${activity.contents.length} item${activity.contents.length === 1 ? "" : "s"}`
                        : language === "zh" ? "暂无内容" : language === "ko" ? "아직 콘텐츠가 없습니다" : language === "es" ? "Aún no hay contenido" : language === "fr" ? "Pas encore de contenu" : language === "de" ? "Noch keine Inhalte" : language === "it" ? "Ancora nessun contenuto" : language === "pt" ? "Ainda não há conteúdos" : language === "nl" ? "Nog geen inhoud" : language === "ar" ? "لا يوجد محتوى بعد" : language === "ru" ? "Пока нет материалов"  : language === "tr" ? "Henüz içerik yok" : language === "pl" ? "Brak treści" : language === "sv" ? "Inget innehåll ännu": "No contents yet"}
                    </p>
                  </div>
                  <span className="inline-block text-gray-300 text-xl group-hover:text-black transition-colors shrink-0 rtl:-scale-x-100">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}

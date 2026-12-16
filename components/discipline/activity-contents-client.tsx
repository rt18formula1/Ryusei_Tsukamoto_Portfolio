"use client";

import { useState } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { tr } from "@/lib/i18n";
import Link from "next/link";
import { ArrowUpRight, Camera, ExternalLink } from "lucide-react";
import type { Activity, Discipline } from "@/types/portfolio-hierarchy";
import type { DeveloperProject } from "@/types/dev-project";
import type { EquipmentSection } from "@/types/equipment";
import {
  buildBreadcrumbs,
  contentHref,
} from "@/lib/portfolio-hierarchy";
import { HierarchyBreadcrumb } from "@/components/portfolio/hierarchy-breadcrumb";
import { DevProjectModal } from "@/components/dev-project/dev-project-modal";
import { SiteFooter } from "@/components/site-footer";
import { EquipmentSectionDisplay } from "@/components/equipment/equipment-section-display";
import { useLanguage } from "@/components/providers/language-provider";

interface ActivityContentsClientProps {
  discipline: Discipline;
  activity: Activity;
  /** Full developer projects keyed by id (for modal). Optional for non-dev activities. */
  projectsById?: Record<string, DeveloperProject>;
  /** Equipment sections for this discipline */
  equipmentSections?: EquipmentSection[];
}

const ACTIVITY_ICONS: Record<string, string> = {
  "rt18.dev": "/github-icon.webp",
  "rt18_music": "/instagram-icon.png",
  "rt18-photo": "/instagram-icon.png",
  "fine-day-plus": "/instagram-icon.png",
};

export function ActivityContentsClient({
  discipline,
  activity,
  projectsById = {},
  equipmentSections = [],
}: ActivityContentsClientProps) {
  const { language, localize } = useLanguage();
  const breadcrumbs = buildBreadcrumbs({ discipline, activity });
  const [selectedProject, setSelectedProject] = useState<DeveloperProject | null>(null);

  const isPhotoActivity = discipline.id === "photographer" || activity.slug === "rt18-photo";
  const activityIcon = ACTIVITY_ICONS[activity.slug];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div>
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
            <div className="flex items-center gap-3 mb-4">
              {activityIcon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm border border-black/10">
                  <img src={activityIcon} alt="" className="h-6 w-6 object-contain" />
                </div>
              )}
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: discipline.color }}
                />
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400">
                  {discipline.name}
                </p>
              </div>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tighter">
              {activity.name}
            </h1>
            {activity.description && (
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600 max-w-2xl leading-relaxed">
                {activity.description}
              </p>
            )}
            {activity.links && activity.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {activity.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 hover:text-blue-800"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} className="rtl:-scale-x-100" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12 max-w-6xl">
          {/* Dedicated Photographer Hub Card */}
          {isPhotoActivity && (
            <div className="mb-12 rounded-3xl border border-black/10 bg-gradient-to-br from-[#fafafa] to-[#f3f4f6] p-6 sm:p-10 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm border border-black/10">
                      <img src="/instagram-icon.png" alt="" className="h-full w-full object-contain" />
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">
                      Instagram Official
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-black">
                    @rt18_photo
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-black/70">
                    {tr(language, "写真撮影・ビジュアルストーリーテリングの記録。日常の瞬間、街並み、建築、モータースポーツ、光と影のグラフィックをInstagramにて公開・発信しています。", "A record of photography and visual storytelling — everyday moments, cityscapes, architecture, motorsport, and graphics of light and shadow, published on Instagram.", "摄影与视觉叙事的记录——日常瞬间、城市风景、建筑、赛车运动，以及光影图形，均发布于 Instagram。", "사진 촬영·비주얼 스토리텔링의 기록. 일상의 순간, 거리 풍경, 건축, 모터스포츠, 빛과 그림자의 그래픽을 Instagram에 공개·발신하고 있습니다.", "Un registro de fotografía y narración visual: momentos cotidianos, paisajes urbanos, arquitectura, automovilismo y gráficos de luz y sombra, publicado en Instagram.", "Un journal de photographie et de narration visuelle : moments du quotidien, paysages urbains, architecture, sport automobile et graphismes d'ombre et de lumière, publié sur Instagram.", "Ein Tagebuch der Fotografie und des visuellen Storytellings: Alltagsmomente, Stadtlandschaften, Architektur, Motorsport und Licht-und-Schatten-Grafiken, veröffentlicht auf Instagram.", "Un diario di fotografia e narrazione visiva: momenti quotidiani, paesaggi urbani, architettura, motorsport e grafiche di luce e ombra, pubblicato su Instagram.", "Um registro de fotografia e narrativa visual — momentos do dia a dia, paisagens urbanas, arquitetura, automobilismo e grafismos de luz e sombra, publicado no Instagram.", "Een verslag van fotografie en visuele storytelling — alledaagse momenten, stadsgezichten, architectuur, motorsport en grafiek van licht en schaduw, gepubliceerd op Instagram.", "سجل للتصوير الفوتوغرافي والسرد البصري — لحظات يومية ومناظر مدن وعمارة ورياضة سيارات ورسوم الضوء والظل، تُنشر على Instagram.", "Записи о фотографии и визуальном повествовании: повседневные моменты, городские пейзажи, архитектура, автоспорт, а также графика света и тени — публикуются в Instagram.", "Fotoğraf ve görsel hikâye anlatımının kaydı — günlük anlar, şehir manzaraları, mimari, motor sporları ile ışık ve gölge grafikleri Instagram'da yayımlanıyor.", "Zapis fotografii i opowiadania wizualnego — codzienne chwile, pejzaże miejskie, architektura, sporty motorowe oraz grafika światła i cienia, publikowane na Instagramie.", "En dokumentation av fotografi och visuellt berättande — vardagliga ögonblick, stadsmiljöer, arkitektur, motorsport och grafik av ljus och skugga, publicerat på Instagram.")}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-bold text-black/50">
                    <span className="rounded-full bg-white border border-black/10 px-3 py-1">#Cityscapes</span>
                    <span className="rounded-full bg-white border border-black/10 px-3 py-1">#Motorsport</span>
                    <span className="rounded-full bg-white border border-black/10 px-3 py-1">#Architecture</span>
                    <span className="rounded-full bg-white border border-black/10 px-3 py-1">#VisualStory</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                  <a
                    href="https://www.instagram.com/rt18_photo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-black px-6 py-4 text-xs font-black uppercase tracking-wider text-white shadow-lg transition hover:bg-blue-600 hover:shadow-xl"
                  >
                    <img src="/instagram-icon.png" alt="" className="h-4 w-4 invert brightness-0" />
                    <span>{tr(language, "Instagramで見る", "View on Instagram", "在 Instagram 查看", "Instagram에서 보기", "Ver en Instagram", "Voir sur Instagram", "Auf Instagram ansehen", "Vedi su Instagram", "Ver no Instagram", "Bekijk op Instagram", "المشاهدة على Instagram", "Смотреть в Instagram", "Instagram'da görüntüle", "Zobacz na Instagramie", "Visa på Instagram")}</span>
                    <ArrowUpRight size={14} className="rtl:-scale-x-100" />
                  </a>
                  <Link
                    href={localize("/links")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-black/15 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:border-black hover:bg-black/5"
                  >
                    <span>{tr(language, "Links（公式リンク一覧）", "Links (official link list)", "链接（官方链接列表）", "Links(공식 링크 목록)", "Enlaces (lista oficial de enlaces)", "Liens (liste officielle de liens)", "Links (offizielle Linkliste)", "Link (elenco ufficiale dei link)", "Links (lista oficial de links)", "Links (officiële linklijst)", "الروابط (قائمة الروابط الرسمية)", "Ссылки (официальный список ссылок)", "Bağlantılar (resmi bağlantı listesi)", "Linki (oficjalna lista linków)", "Länkar (officiell länklista)")}</span>
                    <ArrowUpRight size={13} className="text-black/40 rtl:-scale-x-100" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activity.contents.length === 0 ? (
            !isPhotoActivity && (
              <div className="text-center py-20">
                <p className="text-gray-500">{language === "zh" ? `${activity.name} 的内容即将推出。` : language === "ko" ? `${activity.name} 콘텐츠는 준비 중입니다.` : language === "es" ? `El contenido de ${activity.name} estará disponible próximamente.` : language === "fr" ? `Le contenu de ${activity.name} sera bientôt disponible.` : language === "de" ? `Inhalte zu ${activity.name} sind bald verfügbar.` : language === "it" ? `I contenuti di ${activity.name} saranno presto disponibili.` : language === "pt" ? `Os conteúdos de ${activity.name} estarão disponíveis em breve.` : language === "nl" ? `De inhoud van ${activity.name} is binnenkort beschikbaar.` : language === "ar" ? `محتوى ${activity.name} سيتوفر قريبًا.` : language === "ru" ? `Материалы ${activity.name} скоро появятся.`  : language === "tr" ? `${activity.name} içerikleri yakında geliyor.` : language === "pl" ? `Treści ${activity.name} pojawią się wkrótce.` : language === "sv" ? `Innehåll om ${activity.name} kommer snart.`: `Contents for ${activity.name} are coming soon.`}</p>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {activity.contents.map((content) => {
                const project =
                  content.projectId != null ? projectsById[content.projectId] : undefined;
                const href = contentHref(discipline.id, activity.slug, content.slug);

                return (
                  <div
                    key={content.id}
                    role={project ? "button" : undefined}
                    tabIndex={project ? 0 : undefined}
                    onClick={() => {
                      if (project) setSelectedProject(project);
                    }}
                    onKeyDown={(e) => {
                      if (project && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="group border border-black/10 rounded-xl sm:rounded-2xl overflow-hidden hover:border-black/30 hover:shadow-xl transition-all cursor-pointer"
                  >
                    {content.mainVisualUrl && (
                      <div className="aspect-video bg-gray-100 relative overflow-hidden">
                        <img
                          src={content.mainVisualUrl}
                          alt={content.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-4 sm:p-6">
                      <h2 className="text-base sm:text-xl font-black uppercase tracking-tight mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors">
                        {content.name}
                      </h2>
                      {content.description && (
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                          {content.description}
                        </p>
                      )}
                      <div className="mt-3 sm:mt-4 flex items-center justify-between gap-2">
                        <span className="text-[10px] sm:text-xs font-bold text-gray-400 group-hover:text-black transition-colors">
                          {language === "zh" ? "查看详情 →" : language === "ko" ? "자세히 보기 →" : language === "es" ? "Ver detalles →" : language === "fr" ? "Voir les détails →" : language === "de" ? "Details ansehen →" : language === "it" ? "Vedi i dettagli →" : language === "pt" ? "Ver detalhes →" : language === "nl" ? "Bekijk details →" : language === "ar" ? "عرض التفاصيل ←" : language === "ru" ? "Подробнее →"  : language === "tr" ? "Ayrıntıları gör →" : language === "pl" ? "Zobacz szczegóły →" : language === "sv" ? "Visa detaljer →": "View Details →"}
                        </span>
                        <Link
                          href={localize(href)}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                        >
                          {language === "zh" ? "固定链接" : language === "ko" ? "고정 링크" : language === "es" ? "Enlace permanente" : language === "fr" ? "Lien permanent" : language === "de" ? "Permalink" : language === "it" ? "Link permanente" : language === "pt" ? "Link permanente" : language === "nl" ? "Permalink" : language === "ar" ? "الرابط الدائم" : language === "ru" ? "Постоянная ссылка"  : language === "tr" ? "Kalıcı bağlantı" : language === "pl" ? "Link bezpośredni" : language === "sv" ? "Permanent länk": "Permalink"}
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Equipment Sections */}
        {equipmentSections.length > 0 && (
          <div className="border-t border-black/10">
            {equipmentSections
              .sort((a, b) => a.displayOrder - b.displayOrder)
              .map((section) => (
                <EquipmentSectionDisplay key={section.id} section={section} />
              ))}
          </div>
        )}

        {selectedProject && (
          <DevProjectModal
            project={selectedProject}
            isOpen={!!selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>

      <SiteFooter />
    </div>
  );
}

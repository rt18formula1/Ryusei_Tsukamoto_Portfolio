"use client";

import Link from "next/link";
import { tr } from "@/lib/i18n";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import type { DbNews, DbAlbum } from "@/lib/supabase-queries";

export default function NewsPageClient({ 
  news, 
  albums,
  mapping = [] 
}: { 
  news: DbNews[]; 
  albums: DbAlbum[];
  mapping?: { news_id: string; album_id: string }[];
}) {
  const { language, localize } = useLanguage();
  const [activeTab, setActiveTab] = useState<"news" | "backnumbers">("news");

  // Root albums for backnumbers
  const rootAlbums = albums.filter(a => a.type === "backnumber" && !a.parent_id);
  
  // News not in any album (Recent News)
  const albumNewsIds = new Set(mapping.map(m => m.news_id));
  const recentNews = [...news]
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    .filter(n => !albumNewsIds.has(n.id));

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <div className="flex-1">
        <header className="bg-white border-b border-black/10 py-10 md:py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-8xl font-black tracking-tighter mb-4 uppercase">News</h1>
            <div className="h-2 w-16 md:w-24 bg-black mb-4 md:mb-8" />
            <p className="text-base md:text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
              {language === "zh" ? "获取最新的 F1 比赛结果、赛事分析与围场动态。" : language === "ko" ? "최신 F1 세션 결과, 레이스 분석, 패독 소식을 확인하세요." : language === "es" ? "Mantente al día con los últimos resultados de las sesiones de F1, análisis de carreras e historias del paddock." : language === "fr" ? "Restez informé des derniers résultats des séances de F1, des analyses de course et des histoires du paddock." : language === "de" ? "Bleiben Sie über die neuesten Ergebnisse der F1-Sessions, Rennanalysen und Geschichten aus dem Fahrerlager informiert." : language === "it" ? "Resta aggiornato sugli ultimi risultati delle sessioni di F1, sulle analisi delle gare e sulle storie dal paddock." : language === "pt" ? "Mantenha-se atualizado com os resultados mais recentes das sessões de F1, análises das corridas e histórias do paddock." : language === "nl" ? "Blijf op de hoogte van de nieuwste F1-sessieresultaten, raceanalyses en verhalen uit de paddock." : language === "ar" ? "ابقَ على اطلاع بأحدث نتائج جلسات F1 وتحليلات السباقات وقصص منطقة الصيانة." : language === "ru" ? "Следите за последними результатами сессий F1, анализом гонок и историями из паддока."  : language === "tr" ? "En güncel F1 seans sonuçlarını, yarış analizlerini ve padok hikâyelerini takip edin." : language === "pl" ? "Bądź na bieżąco z najnowszymi wynikami sesji F1, analizami wyścigów i opowieściami z padoku." : language === "sv" ? "Håll dig uppdaterad med de senaste F1-sessionsresultaten, tävlingsanalyserna och berättelserna från depån.": "Stay updated with the latest F1 session results, race analysis, and paddock stories."}
            </p>
            
            {/* Tab Navigation */}
            <div className="flex border-b border-black/10 mt-8">
              <button
                onClick={() => setActiveTab("news")}
                className={`px-6 py-3 text-sm font-black uppercase tracking-widest transition-colors border-b-2 ${
                  activeTab === "news"
                    ? "text-black border-black"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                <span>{tr(language, "最新ニュース", "Latest News", "最新新闻", "최신 뉴스", "Últimas noticias", "Dernières actualités", "Aktuelle Neuigkeiten", "Ultime notizie", "Últimas notícias", "Laatste nieuws", "أحدث الأخبار", "Последние новости", "Son Haberler", "Najnowsze aktualności", "Senaste nyheterna")}</span>{recentNews.length > 0 && <span className="ms-2 text-[10px] bg-black text-white rounded-full px-2 py-0.5">{recentNews.length}</span>}
              </button>
              <button
                onClick={() => setActiveTab("backnumbers")}
                className={`px-6 py-3 text-sm font-black uppercase tracking-widest transition-colors border-b-2 ${
                  activeTab === "backnumbers"
                    ? "text-black border-black"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                <span>{tr(language, "バックナンバー", "Backnumbers", "往期内容", "백넘버", "Números anteriores", "Archives", "Archiv", "Archivio", "Arquivo", "Archief", "الأعداد السابقة", "Предыдущие выпуски", "Geçmiş Sayılar", "Archiwum", "Arkiv")}</span>{rootAlbums.length > 0 && <span className="ms-2 text-[10px] bg-black/10 text-gray-500 rounded-full px-2 py-0.5">{rootAlbums.length}</span>}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-20">
          {/* News Tab Content */}
          {activeTab === "news" && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-12 flex items-center gap-4">
                {tr(language, "最新ニュース", "Latest Updates", "最新新闻", "최신 뉴스", "Últimas novedades", "Dernières nouvelles", "Neueste Nachrichten", "Ultime notizie", "Atualizações recentes", "Laatste updates", "أحدث المستجدات", "Последние обновления", "Son Güncellemeler", "Najnowsze wiadomości", "Senaste uppdateringarna")} <div className="h-px flex-1 bg-black/5" />
              </h2>
              <div className="grid grid-cols-1 gap-8">
                {recentNews.length > 0 ? (
                  recentNews.map((item) => (
                    <Link
                      key={item.id}
                      href={localize(`/news/${item.id}`)}
                      className="group flex flex-col md:flex-row gap-4 md:gap-10 border border-black/10 rounded-2xl md:rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 p-4 md:p-8"
                    >
                      <div className="w-full md:w-64 aspect-video bg-black/5 rounded-2xl overflow-hidden flex-shrink-0">
                        {item.image_url ? (
                          <img src={item.image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-6xl">�</div>
                        )}
                      </div>
                      <div className="flex flex-col justify-center">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                          {item.published_at.split("T")[0]}
                        </p>
                        <h3 className="text-xl md:text-4xl font-black mb-3 md:mb-6 group-hover:text-blue-600 transition-colors leading-tight tracking-tight">
                          {language === "en" ? item.title_en : item.title_ja || item.title_en}
                        </h3>
                        <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                          {tr(language, "記事を読む", "Read Article", "阅读文章", "기사 읽기", "Leer artículo", "Lire l'article", "Artikel lesen", "Leggi l'articolo", "Ler o artigo", "Artikel lezen", "قراءة المقال", "Читать статью", "Yazıyı oku", "Czytaj artykuł", "Läs artikeln")} <span>→</span>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-center py-20 text-gray-400 font-bold italic">
                    {tr(language, "最新ニュースが見つかりません", "No recent news found", "未找到最新新闻", "최신 뉴스를 찾을 수 없습니다", "No se encontraron noticias recientes", "Aucune actualité récente trouvée", "Keine aktuellen Neuigkeiten gefunden", "Nessuna notizia recente trovata", "Nenhuma notícia recente encontrada", "Geen recent nieuws gevonden", "لا توجد أخبار حديثة", "Последние новости не найдены", "Son haber bulunamadı", "Nie znaleziono najnowszych aktualności", "Inga senaste nyheter hittades")}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Backnumbers Tab Content */}
          {activeTab === "backnumbers" && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-12 flex items-center gap-4">
                <span>{tr(language, "バックナンバー", "Backnumbers", "往期内容", "백넘버", "Números anteriores", "Archives", "Archiv", "Archivio", "Arquivo", "Archief", "الأعداد السابقة", "Предыдущие выпуски", "Geçmiş Sayılar", "Archiwum", "Arkiv")}</span>{rootAlbums.length > 0 && <span className="ms-2 text-[10px] bg-black/10 text-gray-500 rounded-full px-2 py-0.5">{rootAlbums.length}</span>} <div className="h-px flex-1 bg-black/5" />
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
                {rootAlbums.map((album) => (
                  <Link
                    key={album.id}
                    href={localize(`/backnumber/${album.id}`)}
                    className="group border border-black/10 rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className="aspect-video bg-black/5 relative overflow-hidden">
                      {album.cover_image_url ? (
                        <img 
                          src={album.cover_image_url} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">�</div>
                      )}
                    </div>
                    <div className="p-4 md:p-8">
                      <h3 className="text-lg md:text-2xl font-black mb-2 md:mb-3">
                        {language === "en" ? album.name_en : album.name_ja || album.name_en}
                      </h3>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-2">
                        {language === "en" ? album.description_en : album.description_ja || album.description_en}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              {rootAlbums.length === 0 && (
                <p className="text-center py-20 text-gray-400 font-bold italic">
                  {tr(language, "バックナンバーが見つかりません", "No backnumbers found", "未找到往期内容", "백넘버를 찾을 수 없습니다", "No se encontraron números anteriores", "Aucune archive trouvée", "Kein Archiv gefunden", "Nessun archivio trovato", "Nenhum arquivo encontrado", "Geen archief gevonden", "لا توجد أعداد سابقة", "Предыдущие выпуски не найдены", "Geçmiş sayı bulunamadı", "Nie znaleziono archiwum", "Inga tidigare nummer hittades")}
                </p>
              )}
            </section>
          )}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}

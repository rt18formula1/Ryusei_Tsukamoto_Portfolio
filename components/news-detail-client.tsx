"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { generateImageProps } from "@/lib/seo-utils";
import type { DbNews, DbPortfolio } from "@/lib/supabase-queries";
import { ShareButtons } from "@/components/share-buttons";
import { RichContent } from "@/components/rich-content";

export default function NewsDetailClient({ 
  newsItem, 
  embeddedPortfolio = [],
  prev,
  next
}: { 
  newsItem: DbNews;
  embeddedPortfolio?: DbPortfolio[];
  prev?: { id: string; title_en: string; title_ja?: string } | null;
  next?: { id: string; title_en: string; title_ja?: string } | null;
}) {
  const { language, localize } = useLanguage();

  if (!newsItem) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">{language === "zh" ? "未找到新闻" : language === "ko" ? "뉴스를 찾을 수 없습니다" : language === "es" ? "Noticia no encontrada" : language === "fr" ? "Actualité introuvable" : language === "de" ? "Neuigkeit nicht gefunden" : language === "it" ? "Notizia non trovata" : language === "pt" ? "Notícia não encontrada" : language === "nl" ? "Nieuws niet gevonden" : language === "ar" ? "الخبر غير موجود" : language === "ru" ? "Новость не найдена"  : language === "tr" ? "Haber bulunamadı" : language === "pl" ? "Nie znaleziono aktualności" : language === "sv" ? "Nyheten hittades inte": "News not found"}</h1>
            <Link href={localize("/news")} className="underline">
              {language === "zh" ? "返回新闻" : language === "ko" ? "뉴스로 돌아가기" : language === "es" ? "Volver a Noticias" : language === "fr" ? "Retour aux actualités" : language === "de" ? "Zurück zu den Neuigkeiten" : language === "it" ? "Torna alle notizie" : language === "pt" ? "Voltar às notícias" : language === "nl" ? "Terug naar nieuws" : language === "ar" ? "العودة إلى الأخبار" : language === "ru" ? "Назад к новостям"  : language === "tr" ? "Haberlere dön" : language === "pl" ? "Powrót do aktualności" : language === "sv" ? "Tillbaka till nyheter": "Back to News"}
            </Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const title = language === "en" ? newsItem.title_en : newsItem.title_ja || newsItem.title_en;
  const body = (language === "en" ? newsItem.body_en : newsItem.body_ja || newsItem.body_en) || "";

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 py-6 md:py-12">
          <header className="mb-12 border-b border-black/10 pb-8">
            <Link href={localize("/news")} className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors flex items-center gap-2 group mb-8">
              <span className="group-hover:-translate-x-1 transition-transform">←</span> {language === "zh" ? "返回新闻" : language === "ko" ? "뉴스로 돌아가기" : language === "es" ? "Volver a Noticias" : language === "fr" ? "Retour aux actualités" : language === "de" ? "Zurück zu den Neuigkeiten" : language === "it" ? "Torna alle notizie" : language === "pt" ? "Voltar às notícias" : language === "nl" ? "Terug naar nieuws" : language === "ar" ? "العودة إلى الأخبار" : language === "ru" ? "Назад к новостям"  : language === "tr" ? "Haberlere dön" : language === "pl" ? "Powrót do aktualności" : language === "sv" ? "Tillbaka till nyheter": "Back to News"}
            </Link>
            <p className="text-sm font-bold text-gray-400 mb-4">{newsItem.published_at.split("T")[0]}</p>
            <h1 className="text-2xl md:text-5xl font-black mb-6 md:mb-8 tracking-tighter leading-tight">{title}</h1>
            {newsItem.image_url && (
              <div className="aspect-video relative rounded-2xl md:rounded-3xl overflow-hidden bg-black/5 border border-black/10 shadow-xl">
                {(() => {
                        const imageProps = generateImageProps(newsItem.image_url, title, "news");
                        return imageProps ? (
                          <img {...imageProps} className="w-full h-full object-cover" />
                        ) : null;
                      })()}
              </div>
            )}
          </header>

          {(language === "zh" || language === "ko" || language === "es" || language === "fr" || language === "de" || language === "it" || language === "pt" || language === "nl" || language === "ar" || language === "ru" || language === "tr" || language === "pl" || language === "sv") && body && (
            <p className="mb-6 text-xs text-gray-400">{language === "es" ? "Nota: este contenido aún no tiene versión en español, por lo que a continuación se muestra el texto original en japonés." : language === "fr" ? "Note : ce contenu n'a pas encore de version française ; le texte original en japonais est donc affiché ci-dessous." : language === "de" ? "Hinweis: Dieser Inhalt hat noch keine deutsche Version; daher wird unten der japanische Originaltext angezeigt." : language === "it" ? "Nota: questo contenuto non ha ancora una versione italiana, quindi di seguito viene mostrato il testo originale giapponese." : language === "pt" ? "Nota: este conteúdo ainda não tem uma versão em português, por isso o texto original em japonês é exibido abaixo." : language === "nl" ? "Opmerking: deze inhoud heeft nog geen Nederlandse versie, daarom wordt hieronder de Japanse originele tekst weergegeven." : language === "ar" ? "ملاحظة: لا توجد بعد نسخة عربية لهذا المحتوى، لذا يُعرض أدناه النص الياباني الأصلي." : language === "ru" ? "Примечание: у этого материала пока нет русской версии, поэтому ниже показан оригинальный текст на японском."  : language === "tr" ? "Not: Bu içeriğin henüz Türkçe sürümü olmadığı için aşağıda Japonca özgün metin gösterilmektedir." : language === "pl" ? "Uwaga: ten materiał nie ma jeszcze wersji polskiej, dlatego poniżej pokazano oryginalny tekst japoński." : language === "sv" ? "Obs: Det här innehållet har ännu ingen svensk version, så den japanska originaltexten visas nedan.": language === "ko" ? "참고: 이 항목은 아직 한국어 버전이 없어 아래에 일본어 원문을 표시합니다." : "注：本条目尚无中文版本，以下显示日文原文。"}</p>
          )}
          <div className="prose prose-xl max-w-none text-black leading-relaxed font-medium mb-12">
            <RichContent content={body} embeddedPortfolio={embeddedPortfolio} />
          </div>

          <ShareButtons title={title} />

          <div className="border-t border-black/10 pt-12 flex flex-col md:flex-row gap-8 justify-between items-center mb-12">
            {prev ? (
              <Link href={localize(`/news/${prev.id}`)} className="group flex-1 flex items-center gap-4 text-start w-full">
                <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">←</div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{language === "zh" ? "上一条" : language === "ko" ? "이전 기사" : language === "es" ? "Artículo anterior" : language === "fr" ? "Article précédent" : language === "de" ? "Vorheriger Artikel" : language === "it" ? "Articolo precedente" : language === "pt" ? "Artigo anterior" : language === "nl" ? "Vorig artikel" : language === "ar" ? "المقال السابق" : language === "ru" ? "Предыдущая статья"  : language === "tr" ? "Önceki yazı" : language === "pl" ? "Poprzedni artykuł" : language === "sv" ? "Föregående artikel": "Previous Story"}</p>
                  <p className="font-bold line-clamp-1">{language === "en" ? prev.title_en : prev.title_ja || prev.title_en}</p>
                </div>
              </Link>
            ) : <div className="flex-1" />}

            {next ? (
              <Link href={localize(`/news/${next.id}`)} className="group flex-1 flex items-center gap-4 text-end justify-end w-full">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{language === "zh" ? "下一条" : language === "ko" ? "다음 기사" : language === "es" ? "Artículo siguiente" : language === "fr" ? "Article suivant" : language === "de" ? "Nächster Artikel" : language === "it" ? "Articolo successivo" : language === "pt" ? "Artigo seguinte" : language === "nl" ? "Volgend artikel" : language === "ar" ? "المقال التالي" : language === "ru" ? "Следующая статья"  : language === "tr" ? "Sonraki yazı" : language === "pl" ? "Następny artykuł" : language === "sv" ? "Nästa artikel": "Next Story"}</p>
                  <p className="font-bold line-clamp-1">{language === "en" ? next.title_en : next.title_ja || next.title_en}</p>
                </div>
                <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">→</div>
              </Link>
            ) : <div className="flex-1" />}
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

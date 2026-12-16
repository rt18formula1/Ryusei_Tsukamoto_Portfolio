"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { generateImageProps } from "@/lib/seo-utils";
import type { DbPortfolio } from "@/lib/supabase-queries";
import Image from "next/image";
import { RichContent } from "@/components/rich-content";

export default function PortfolioDetailClient({ portfolioItem }: { portfolioItem: DbPortfolio }) {
  const { language, localize } = useLanguage();

  if (!portfolioItem) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{language === "zh" ? "未找到作品" : language === "ko" ? "포트폴리오를 찾을 수 없습니다" : language === "es" ? "Portafolio no encontrado" : language === "fr" ? "Portfolio introuvable" : language === "de" ? "Portfolio nicht gefunden" : language === "it" ? "Portfolio non trovato" : language === "pt" ? "Portfólio não encontrado" : language === "nl" ? "Portfolio niet gevonden" : language === "ar" ? "معرض الأعمال غير موجود" : language === "ru" ? "Работа не найдена"  : language === "tr" ? "Çalışma bulunamadı" : language === "pl" ? "Nie znaleziono pracy" : language === "sv" ? "Verket hittades inte": "Portfolio not found"}</h1>
          <Link href={localize("/portfolio")} className="underline">
            {language === "zh" ? "返回作品集" : language === "ko" ? "포트폴리오로 돌아가기" : language === "es" ? "Volver al portafolio" : language === "fr" ? "Retour au portfolio" : language === "de" ? "Zurück zum Portfolio" : language === "it" ? "Torna al portfolio" : language === "pt" ? "Voltar ao portfólio" : language === "nl" ? "Terug naar portfolio" : language === "ar" ? "العودة إلى معرض الأعمال" : language === "ru" ? "Назад к портфолио"  : language === "tr" ? "Portföye dön" : language === "pl" ? "Powrót do portfolio" : language === "sv" ? "Tillbaka till portfolion": "Back to Portfolio"}
          </Link>
        </div>
      </div>
    );
  }

  // DB content has no Chinese/Korean fields yet: fall back to Japanese on /zh and /ko.
  const body =
    language === "en"
      ? portfolioItem.body_en || ""
      : portfolioItem.body_ja || portfolioItem.body_en || "";

  return (
    <div className="min-h-screen bg-white text-black">
      <header className="bg-white border-b border-black/10">
        <div className="container mx-auto px-4 py-4">
          <Link href={localize("/portfolio")} className="hover:underline">
            ← {language === "zh" ? "返回作品集" : language === "ko" ? "포트폴리오로 돌아가기" : language === "es" ? "Volver al portafolio" : language === "fr" ? "Retour au portfolio" : language === "de" ? "Zurück zum Portfolio" : language === "it" ? "Torna al portfolio" : language === "pt" ? "Voltar ao portfólio" : language === "nl" ? "Terug naar portfolio" : language === "ar" ? "العودة إلى معرض الأعمال" : language === "ru" ? "Назад к портфолио"  : language === "tr" ? "Portföye dön" : language === "pl" ? "Powrót do portfolio" : language === "sv" ? "Tillbaka till portfolion": "Back to Portfolio"}
          </Link>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold mb-2">
            {language === "en" ? portfolioItem.title_en : portfolioItem.title_ja || portfolioItem.title_en}
          </h2>
          <p className="text-gray-500">{portfolioItem.created_at?.split("T")[0]}</p>
        </div>
        <div className="w-full bg-black/5 border border-black/10 rounded-lg overflow-hidden aspect-square md:aspect-video flex items-center justify-center text-7xl relative">
          {portfolioItem.image_url ? (() => {
                        const imageProps = generateImageProps(portfolioItem.image_url, language === "en" ? portfolioItem.title_en : portfolioItem.title_ja || portfolioItem.title_en, "portfolio");
                        return imageProps ? (
                          <Image {...imageProps} fill className="object-cover" />
                        ) : null;
                      })() : (
            <span>🎨</span>
          )}
        </div>
        {(language === "zh" || language === "ko" || language === "es" || language === "fr" || language === "de" || language === "it" || language === "pt" || language === "nl" || language === "ar" || language === "ru" || language === "tr" || language === "pl" || language === "sv") && body && (
          <p className="mt-8 text-xs text-gray-400">{language === "es" ? "Nota: este contenido aún no tiene versión en español, por lo que a continuación se muestra el texto original en japonés." : language === "fr" ? "Note : ce contenu n'a pas encore de version française ; le texte original en japonais est donc affiché ci-dessous." : language === "de" ? "Hinweis: Dieser Inhalt hat noch keine deutsche Version; daher wird unten der japanische Originaltext angezeigt." : language === "it" ? "Nota: questo contenuto non ha ancora una versione italiana, quindi di seguito viene mostrato il testo originale giapponese." : language === "pt" ? "Nota: este conteúdo ainda não tem uma versão em português, por isso o texto original em japonês é exibido abaixo." : language === "nl" ? "Opmerking: deze inhoud heeft nog geen Nederlandse versie, daarom wordt hieronder de Japanse originele tekst weergegeven." : language === "ar" ? "ملاحظة: لا توجد بعد نسخة عربية لهذا المحتوى، لذا يُعرض أدناه النص الياباني الأصلي." : language === "ru" ? "Примечание: у этого материала пока нет русской версии, поэтому ниже показан оригинальный текст на японском."  : language === "tr" ? "Not: Bu içeriğin henüz Türkçe sürümü olmadığı için aşağıda Japonca özgün metin gösterilmektedir." : language === "pl" ? "Uwaga: ten materiał nie ma jeszcze wersji polskiej, dlatego poniżej pokazano oryginalny tekst japoński." : language === "sv" ? "Obs: Det här innehållet har ännu ingen svensk version, så den japanska originaltexten visas nedan.": language === "ko" ? "참고: 이 항목은 아직 한국어 버전이 없어 아래에 일본어 원문을 표시합니다." : "注：本条目尚无中文版本，以下显示日文原文。"}</p>
        )}
        <div className="mt-8 max-w-none text-black leading-relaxed">
          {body ? (
            <RichContent content={body} />
          ) : (
            <p className="text-gray-500">{language === "zh" ? "暂无说明。" : language === "ko" ? "아직 설명이 없습니다." : language === "es" ? "Aún no hay descripción." : language === "fr" ? "Pas encore de description." : language === "de" ? "Noch keine Beschreibung." : language === "it" ? "Ancora nessuna descrizione." : language === "pt" ? "Ainda não há descrição." : language === "nl" ? "Nog geen beschrijving." : language === "ar" ? "لا يوجد وصف بعد." : language === "ru" ? "Описания пока нет."  : language === "tr" ? "Henüz açıklama yok." : language === "pl" ? "Brak opisu." : language === "sv" ? "Ingen beskrivning ännu.": "No description yet."}</p>
          )}
        </div>
      </main>
    </div>
  );
}

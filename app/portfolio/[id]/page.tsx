import { getPortfolioById, getAdjacentPortfolio } from "@/lib/supabase-queries";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LocalizedLink as Link } from "@/components/localized-link";
import { notFound } from "next/navigation";
import { ShareButtons } from "@/components/share-buttons";
import { headers } from "next/headers";
import { dbText, languageFromPathname, tr } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function PortfolioDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const language = languageFromPathname((await headers()).get("x-pathname") ?? "/");
  const title = (item: { title_ja?: string | null; title_en?: string | null }) => dbText(language, item.title_ja, item.title_en);
  const item = await getPortfolioById(id);

  if (!item) {
    notFound();
  }

  const { prev, next } = await getAdjacentPortfolio(item.sort_order);

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12">
          <Link href="/portfolio" className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors flex items-center gap-2 group">
            <span className="group-hover:-translate-x-1 transition-transform">←</span> {tr(language, "ポートフォリオに戻る", "Back to Portfolio", "返回作品集", "포트폴리오로 돌아가기", "Volver al portafolio", "Retour au portfolio", "Zurück zum Portfolio", "Torna al portfolio", "Voltar ao portfólio", "Terug naar portfolio", "العودة إلى معرض الأعمال", "Назад к портфолио", "Portföye Dön", "Powrót do portfolio", "Tillbaka till portfolion")}
          </Link>
        </div>

        <div className="space-y-12 mb-20">
          {item.image_url ? (
            <div className="rounded-3xl overflow-hidden border border-black/10 bg-black/5 shadow-2xl">
              <img src={item.image_url} alt={title(item)} className="w-full h-auto" />
            </div>
          ) : (
            <div className="aspect-square bg-black/5 rounded-3xl flex items-center justify-center text-8xl">
              🎨
            </div>
          )}

          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">{title(item)}</h1>
            {(language === "zh" || language === "ko" || language === "es" || language === "fr" || language === "de" || language === "it" || language === "pt" || language === "nl" || language === "ar" || language === "ru" || language === "tr" || language === "pl" || language === "sv") && dbText(language, item.body_ja, item.body_en) && (
              <p className="text-xs text-gray-400">{language === "es" ? "Nota: este contenido aún no tiene versión en español, por lo que a continuación se muestra el texto original en japonés." : language === "fr" ? "Note : ce contenu n'a pas encore de version française ; le texte original en japonais est donc affiché ci-dessous." : language === "de" ? "Hinweis: Dieser Inhalt hat noch keine deutsche Version; daher wird unten der japanische Originaltext angezeigt." : language === "it" ? "Nota: questo contenuto non ha ancora una versione italiana, quindi di seguito viene mostrato il testo originale giapponese." : language === "pt" ? "Nota: este conteúdo ainda não tem uma versão em português, por isso o texto original em japonês é exibido abaixo." : language === "nl" ? "Opmerking: deze inhoud heeft nog geen Nederlandse versie, daarom wordt hieronder de Japanse originele tekst weergegeven." : language === "ar" ? "ملاحظة: لا توجد بعد نسخة عربية لهذا المحتوى، لذا يُعرض أدناه النص الياباني الأصلي." : language === "ru" ? "Примечание: у этого материала пока нет русской версии, поэтому ниже показан оригинальный текст на японском."  : language === "tr" ? "Not: Bu içeriğin henüz Türkçe sürümü olmadığı için aşağıda Japonca özgün metin gösterilmektedir." : language === "pl" ? "Uwaga: ten materiał nie ma jeszcze wersji polskiej, dlatego poniżej pokazano oryginalny tekst japoński." : language === "sv" ? "Obs: Det här innehållet har ännu ingen svensk version, så den japanska originaltexten visas nedan.": language === "ko" ? "참고: 이 항목은 아직 한국어 버전이 없어 아래에 일본어 원문을 표시합니다." : "注：本条目尚无中文版本，以下显示日文原文。"}</p>
            )}
            {dbText(language, item.body_ja, item.body_en) && (
              <div className="prose prose-xl max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed font-medium">
                {dbText(language, item.body_ja, item.body_en)}
              </div>
            )}
          </div>
        </div>

        {/* Share Section */}
        <ShareButtons title={title(item)} />

        {/* Navigation */}
        <div className="border-t border-black/10 pt-12 flex flex-col md:flex-row gap-8 justify-between items-center mb-12">
          {prev ? (
            <Link href={`/portfolio/${prev.id}`} className="group flex-1 flex items-center gap-4 text-start w-full">
              <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">←</div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{tr(language, "前へ", "Previous", "上一条", "이전", "Anterior", "Précédent", "Zurück", "Indietro", "Anterior", "Vorige", "السابق", "Назад", "Önceki", "Poprzednia", "Föregående")}</p>
                <p className="font-bold line-clamp-1">{title(prev)}</p>
              </div>
            </Link>
          ) : <div className="flex-1" />}

          {next ? (
            <Link href={`/portfolio/${next.id}`} className="group flex-1 flex items-center gap-4 text-end justify-end w-full">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{tr(language, "次へ", "Next", "下一条", "다음", "Siguiente", "Suivant", "Weiter", "Avanti", "Próximo", "Volgende", "التالي", "Далее", "Sonraki", "Następna", "Nästa")}</p>
                <p className="font-bold line-clamp-1">{title(next)}</p>
              </div>
              <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">→</div>
            </Link>
          ) : <div className="flex-1" />}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}


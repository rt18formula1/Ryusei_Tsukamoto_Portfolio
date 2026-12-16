import { SiteHeader } from "@/components/site-header";
import { getAlbumsByType, getPortfolioByAlbumId } from "@/lib/supabase-queries";
import { LocalizedLink as Link } from "@/components/localized-link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { dbText, languageFromPathname, tr } from "@/lib/i18n";

export const revalidate = 60;

export default async function PortfolioAlbumPage({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const language = languageFromPathname((await headers()).get("x-pathname") ?? "/");

  // First verify the album exists
  const albums = await getAlbumsByType("portfolio");
  const album = albums.find((a) => a.id === album_id);

  if (!album) {
    notFound();
  }

  // Fetch portfolio items belonging to this album
  const portfolioList = await getPortfolioByAlbumId(album.id);

  return (
    <div className="min-h-screen bg-white text-black">
      <SiteHeader />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/portfolio" className="text-gray-500 hover:underline mb-4 inline-block">
            ← {tr(language, "ポートフォリオに戻る", "Back to Portfolio", "返回作品集", "포트폴리오로 돌아가기", "Volver al portafolio", "Retour au portfolio", "Zurück zum Portfolio", "Torna al portfolio", "Voltar ao portfólio", "Terug naar portfolio", "العودة إلى معرض الأعمال", "Назад к портфолио", "Portföye Dön", "Powrót do portfolio", "Tillbaka till portfolion")}
          </Link>
          <h1 className="text-4xl font-bold mb-2">
            {dbText(language, album.name_ja, album.name_en)}
          </h1>
          {dbText(language, album.description_ja, album.description_en) && (
            <p className="text-gray-600">{dbText(language, album.description_ja, album.description_en)}</p>
          )}
        </div>

        {portfolioList.length === 0 ? (
          <p className="text-gray-500">{tr(language, "このアルバムには作品がありません。", "No works in this album.", "该相册暂无作品。", "이 앨범에는 작품이 없습니다.", "No hay obras en este álbum.", "Aucune œuvre dans cet album.", "Keine Werke in diesem Album.", "Nessuna opera in questo album.", "Nenhuma obra neste álbum.", "Geen werken in dit album.", "لا توجد أعمال في هذا الألبوم.", "В этом альбоме нет работ.", "Bu albümde hiç çalışma yok.", "W tym albumie nie ma żadnych prac.", "Det finns inga verk i det här albumet.")}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioList.map((work) => (
              <Link
                key={work.id}
                href={`/portfolio/${work.id}`}
                className="border border-black/10 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white"
              >
                <div className="aspect-square bg-black/5 border-b border-black/10 overflow-hidden flex items-center justify-center text-5xl relative">
                  {work.image_url ? (
                    <img src={work.image_url} alt={dbText(language, work.title_ja, work.title_en)} className="w-full h-full object-cover" />
                  ) : (
                    <span>🎨</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{dbText(language, work.title_ja, work.title_en)}</h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

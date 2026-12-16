import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getAlbumsByType, getNewsByAlbumId } from "@/lib/supabase-queries";
import { LocalizedLink as Link } from "@/components/localized-link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { dbText, languageFromPathname, tr } from "@/lib/i18n";

export const revalidate = 60;

export default async function BacknumberAlbumPage({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const language = languageFromPathname((await headers()).get("x-pathname") ?? "/");
  const albums = await getAlbumsByType("backnumber");
  const album = albums.find((a) => a.id === album_id);

  if (!album) {
    notFound();
  }

  const newsList = await getNewsByAlbumId(album.id);
  const childAlbums = albums.filter((item) => item.parent_id === album.id);

  const breadcrumbs: typeof albums = [];
  let cursor: (typeof album) | null = album;
  while (cursor) {
    breadcrumbs.unshift(cursor);
    const parentId: string | null = cursor.parent_id;
    cursor = parentId ? albums.find((item) => item.id === parentId) ?? null : null;
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        <header className="mb-12 border-b border-black/10 pb-12">
          <nav className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400 mb-8">
            <Link href="/news" className="hover:text-black transition-colors">{tr(language, "ニュース", "News", "新闻", "뉴스", "Noticias", "Actualités", "Neuigkeiten", "Notizie", "Notícias", "Nieuws", "الأخبار", "Новости", "Haberler", "Aktualności", "Nyheter")}</Link>
            <span className="opacity-30">/</span>
            <Link href="/news" className="hover:text-black transition-colors">{tr(language, "バックナンバー", "Backnumbers", "往期内容", "백넘버", "Números anteriores", "Archives", "Archiv", "Archivio", "Arquivo", "Archief", "الأعداد السابقة", "Предыдущие выпуски", "Geçmiş Sayılar", "Archiwum", "Arkiv")}</Link>
            {breadcrumbs.map((crumb) => (
              <div key={crumb.id} className="flex items-center gap-3">
                <span className="opacity-30">/</span>
                <Link 
                  href={`/backnumber/${crumb.id}`} 
                  className={crumb.id === album.id ? "text-black border-b-2 border-black" : "hover:text-black transition-colors"}
                >
                  {dbText(language, crumb.name_ja, crumb.name_en)}
                </Link>
              </div>
            ))}
          </nav>
          
          <h1 className="text-5xl font-black mb-4 tracking-tighter">{dbText(language, album.name_ja, album.name_en)}</h1>
          {dbText(language, album.description_ja, album.description_en) && (
            <p className="text-xl text-gray-500 font-medium max-w-3xl leading-relaxed">{dbText(language, album.description_ja, album.description_en)}</p>
          )}
        </header>

        <div className="space-y-20 mb-20">
          {childAlbums.length > 0 && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-10">{tr(language, "サブコレクション", "Subcollections", "子合集", "서브 컬렉션", "Subcolecciones", "Sous-collections", "Unter-Sammlungen", "Sotto-raccolte", "Subcoleções", "Subcollecties", "المجموعات الفرعية", "Подколлекции", "Alt Koleksiyonlar", "Podkolekcje", "Underkollektioner")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {childAlbums.map((child) => (
                  <Link
                    key={child.id}
                    href={`/backnumber/${child.id}`}
                    className="group border border-black/10 rounded-2xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className="aspect-[4/3] bg-black/5 relative overflow-hidden">
                      {child.cover_image_url ? (
                        <img 
                          src={child.cover_image_url} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">📁</div>
                      )}
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-black mb-2">{dbText(language, child.name_ja, child.name_en)}</h3>
                      <p className="text-sm text-gray-500 font-medium line-clamp-2">{dbText(language, child.description_ja, child.description_en)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-10">{tr(language, "記事", "Articles", "文章", "기사", "Artículos", "Articles", "Artikel", "Articoli", "Artigos", "Artikelen", "المقالات", "Статьи", "Yazılar", "Artykuły", "Artiklar")}</h2>
            <div className="grid grid-cols-1 gap-8">
              {newsList.length === 0 ? (
                <p className="text-gray-400 font-bold italic">{tr(language, "このコレクションに記事はありません。", "No articles found in this collection.", "该合集中暂无文章。", "이 컬렉션에는 기사가 없습니다.", "No hay artículos en esta colección.", "Aucun article dans cette collection.", "Keine Artikel in dieser Sammlung.", "Nessun articolo in questa raccolta.", "Nenhum artigo encontrado nesta coleção.", "Geen artikelen gevonden in deze collectie.", "لا توجد مقالات في هذه المجموعة.", "В этой коллекции нет статей.", "Bu koleksiyonda yazı bulunamadı.", "W tej kolekcji nie ma artykułów.", "Det finns inga artiklar i den här kollektionen.")}</p>
              ) : (
                newsList.map((newsItem) => (
                  <Link
                    key={newsItem.id}
                    href={`/news/${newsItem.id}`}
                    className="group flex flex-col md:flex-row gap-8 border border-black/10 rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 p-6"
                  >
                    <div className="w-full md:w-48 aspect-video md:aspect-square bg-black/5 rounded-2xl overflow-hidden flex-shrink-0">
                      {newsItem.image_url ? (
                        <img src={newsItem.image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">📰</div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">{newsItem.published_at.split("T")[0]}</p>
                      <h3 className="text-3xl font-black mb-4 group-hover:text-blue-600 transition-colors leading-tight">{dbText(language, newsItem.title_ja, newsItem.title_en)}</h3>
                      <p className="text-sm font-bold text-black group-hover:translate-x-2 transition-transform">{tr(language, "記事を読む →", "Read full article →", "阅读全文 →", "기사 읽기 →", "Leer el artículo completo →", "Lire l'article complet →", "Gesamten Artikel lesen →", "Leggi l'articolo completo →", "Ler o artigo completo →", "Lees het volledige artikel →", "قراءة المقال كاملًا ←", "Читать статью полностью →", "Yazının tamamını oku →", "Czytaj cały artykuł →", "Läs hela artikeln →")}</p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

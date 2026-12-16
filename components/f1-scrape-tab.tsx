"use client";

import { useEffect } from "react";
import { localizedPath, tr, type Language } from "@/lib/i18n";
import { F1_2026_CALENDAR } from "@/lib/f1-data-constants";
import { getCalendarForYear, getCalendarLinksForYear } from "@/lib/f1-calendar-data";

type ScrapeTab = "schedule" | "races" | "drivers" | "teams";

interface Props {
  language?: Language;
  tab: ScrapeTab;
  year: number;
  data: any;
  loading: boolean;
  onLoad: (tab: string, year: number) => void;
}

export default function F1ScrapeTab({ tab, year, data, loading, onLoad, language = "ja" }: Props) {
  useEffect(() => {
    onLoad(tab, year);
  }, [tab, year]);

  const tabClass = "w-full text-sm";
  const thClass = "py-2 px-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider border-b-2 border-gray-200";
  const tdClass = "py-2 px-3 border-b border-gray-100";

  if (loading) return <div className="text-center py-16 text-gray-400">{tr(language, "読み込み中...", "Loading...", "加载中...", "불러오는 중...", "Cargando...", "Chargement...", "Wird geladen...", "Caricamento...", "Carregando...", "Laden...", "جارٍ التحميل...", "Загрузка...", "Yükleniyor...", "Ładowanie...", "Laddar...")}</div>;
  if (!data) return <div className="text-center py-16 text-gray-400">{tr(language, "データがありません", "No data", "暂无数据", "데이터가 없습니다", "Sin datos", "Aucune donnée", "Keine Daten", "Nessun dato", "Sem dados", "Geen gegevens", "لا توجد بيانات", "Нет данных", "Veri yok", "Brak danych", "Inga data")}</div>;

  // Schedule: static data for 2018-2025, F1_2026_CALENDAR for 2026, iCal links for 2027+
  if (tab === "schedule") {
    const historicRows = getCalendarForYear(year);
    const rows = year <= 2025 ? historicRows : year === 2026 ? F1_2026_CALENDAR : null;
    const calLinks = getCalendarLinksForYear(year);

    return (
      <div>
        <h2 className="text-xl font-bold mb-2">{year} {tr(language, "シーズンスケジュール", "Season Schedule", "赛季赛程", "시즌 스케줄", "Calendario de la temporada", "Calendrier de la saison", "Saisonkalender", "Calendario della stagione", "Calendário da temporada", "Seizoenskalender", "جدول الموسم", "Расписание сезона", "Sezon Programı", "Harmonogram sezonu", "Säsongsschema")}</h2>
        <a href={localizedPath("/calendar", language)} className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:underline mb-4 block">
          {tr(language, "→ カレンダーページで見る", "→ View in Calendar page", "→ 在日历页面查看", "→ 캘린더 페이지에서 보기", "→ Ver en la página del calendario", "→ Voir sur la page du calendrier", "→ Auf der Kalenderseite ansehen", "→ Vedi nella pagina del calendario", "→ Ver na página do calendário", "→ Bekijk op de kalenderpagina", "← العرض في صفحة التقويم", "→ Смотреть на странице календаря", "→ Takvim sayfasında görüntüle", "→ Zobacz na stronie kalendarza", "→ Visa på kalendersidan")}
        </a>

        {/* Calendar registration panel for seasons with iCal/gcal URL */}
        {calLinks && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-700">{tr(language, "カレンダーに登録", "Add to Calendar", "添加到日历", "캘린더에 등록", "Añadir al calendario", "Ajouter au calendrier", "Zum Kalender hinzufügen", "Aggiungi al calendario", "Adicionar ao calendário", "Toevoegen aan kalender", "الإضافة إلى التقويم", "Добавить в календарь", "Takvime ekle", "Dodaj do kalendarza", "Lägg till i kalender")}</p>
              {calLinks.note && <p className="text-xs text-gray-500 mt-0.5">{calLinks.note}</p>}
            </div>
            <div className="flex gap-2 flex-wrap">
              {calLinks.gcal && (
                <a
                  href={calLinks.gcal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  📅 {tr(language, "Google カレンダー", "Google Calendar", "Google 日历", "Google 캘린더", "Google Calendar", "Google Calendar", "Google Calendar", "Google Calendar", "Google Calendar", "Google Calendar", "Google Calendar", "Google Календарь", "Google Takvim", "Kalendarz Google", "Google Kalender")}
                </a>
              )}
              {calLinks.ical && (
                <a
                  href={calLinks.ical}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 text-white text-xs font-semibold rounded-lg hover:bg-gray-900 transition-colors"
                >
                  📆 {tr(language, "iCal / Apple カレンダー", "iCal / Apple Calendar", "iCal / Apple 日历", "iCal / Apple 캘린더", "iCal / Apple Calendar", "iCal / Apple Calendar", "iCal / Apple Calendar", "iCal / Apple Calendar", "iCal / Apple Calendar", "iCal / Apple Calendar", "iCal / Apple Calendar", "iCal / Apple Календарь", "iCal / Apple Takvim", "iCal / Kalendarz Apple", "iCal / Apple Kalender")}
                </a>
              )}
            </div>
          </div>
        )}

        {rows ? (
          <div className="overflow-x-auto">
            <table className={tabClass}>
              <thead>
                <tr>
                  <th className={thClass}>Round</th>
                  <th className={thClass}>Grand Prix</th>
                  <th className={thClass}>Circuit</th>
                  <th className={thClass}>Dates</th>
                  <th className={thClass}>Sprint</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.round} className={r.cancelled ? "opacity-40" : "hover:bg-gray-50"}>
                    <td className={tdClass + " text-gray-500"}>{r.round}</td>
                    <td className={tdClass + " font-medium"}>{r.country}{r.cancelled ? " ✕" : ""}</td>
                    <td className={tdClass + " text-gray-600"}>{r.circuit}</td>
                    <td className={tdClass}>{r.dates}</td>
                    <td className={tdClass + " text-center"}>{r.hasSprint ? "🏎" : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg mb-2">📅</p>
            <p className="font-medium">{language === "es" ? `Los datos del calendario de ${year} aún no están registrados` : language === "fr" ? `Les données du calendrier ${year} ne sont pas encore enregistrées` : language === "de" ? `Die Kalenderdaten für ${year} sind noch nicht registriert` : language === "it" ? `I dati del calendario per il ${year} non sono ancora registrati` : language === "pt" ? `Os dados do calendário de ${year} ainda não estão registados` : language === "nl" ? `De kalendergegevens voor ${year} zijn nog niet geregistreerd` : language === "ar" ? `بيانات تقويم عام ${year} غير مسجلة بعد` : language === "ru" ? `Данные календаря на ${year} год ещё не зарегистрированы`  : language === "tr" ? `${year} yılı takvim verileri henüz kayıtlı değil` : language === "pl" ? `Dane kalendarza na rok ${year} nie są jeszcze zarejestrowane` : language === "sv" ? `Kalenderdata för ${year} är ännu inte registrerade`: `${year}年のカレンダーデータは未登録です`}</p>
            <p className="text-sm mt-1">{language === "es" ? "Cuando el sitio oficial publique la URL de iCal, añádela a F1_CALENDAR_LINKS en lib/f1-calendar-data.ts" : language === "fr" ? "Lorsque le site officiel publiera l'URL iCal, ajoutez-la à F1_CALENDAR_LINKS dans lib/f1-calendar-data.ts" : language === "de" ? "Sobald die offizielle Website die iCal-URL veröffentlicht, fügen Sie sie zu F1_CALENDAR_LINKS in lib/f1-calendar-data.ts hinzu" : language === "it" ? "Quando il sito ufficiale pubblicherà l'URL iCal, aggiungilo a F1_CALENDAR_LINKS in lib/f1-calendar-data.ts" : language === "pt" ? "Quando o site oficial publicar o URL do iCal, adicione-o a F1_CALENDAR_LINKS em lib/f1-calendar-data.ts" : language === "nl" ? "Voeg de iCal-URL, zodra de officiële website deze publiceert, toe aan F1_CALENDAR_LINKS in lib/f1-calendar-data.ts" : language === "ar" ? "عند نشر رابط iCal على الموقع الرسمي، أضفه إلى F1_CALENDAR_LINKS في lib/f1-calendar-data.ts" : language === "ru" ? "Когда официальный сайт опубликует URL iCal, добавьте его в F1_CALENDAR_LINKS в lib/f1-calendar-data.ts"  : language === "tr" ? "Resmi site iCal URL'sini yayımladığında, lib/f1-calendar-data.ts içindeki F1_CALENDAR_LINKS'e ekleyin" : language === "pl" ? "Gdy oficjalna strona opublikuje adres URL iCal, dodaj go do F1_CALENDAR_LINKS w lib/f1-calendar-data.ts" : language === "sv" ? "När den officiella webbplatsen publicerar iCal-URL:en, lägg till den i F1_CALENDAR_LINKS i lib/f1-calendar-data.ts": "公式サイトでiCal URLが公開され次第、lib/f1-calendar-data.ts の F1_CALENDAR_LINKS に追記してください"}</p>
          </div>
        )}
      </div>
    );
  }

  // Races
  if (tab === "races") {
    const rows: any[] = data.rows ?? [];
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{year} Race Results</h2>
        <div className="overflow-x-auto">
          <table className={tabClass}>
            <thead>
              <tr>
                <th className={thClass}>Grand Prix</th>
                <th className={thClass}>Date</th>
                <th className={thClass}>Winner</th>
                <th className={thClass}>Team</th>
                <th className={thClass}>Laps</th>
                <th className={thClass}>Time</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className={tdClass + " font-medium"}>{r.grandPrix}</td>
                  <td className={tdClass + " text-gray-500"}>{r.date}</td>
                  <td className={tdClass}>{r.winner}</td>
                  <td className={tdClass + " text-gray-600"}>{r.team}</td>
                  <td className={tdClass + " text-end text-gray-500"}>{r.laps}</td>
                  <td className={tdClass + " text-gray-500"}>{r.time}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No results yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Drivers
  if (tab === "drivers") {
    const rows: any[] = data.rows ?? [];
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{year} Driver Standings</h2>
        <div className="overflow-x-auto">
          <table className={tabClass}>
            <thead>
              <tr>
                <th className={thClass + " w-12"}>Pos</th>
                <th className={thClass}>Driver</th>
                <th className={thClass}>Nationality</th>
                <th className={thClass}>Team</th>
                <th className={thClass + " text-end"}>Pts</th>
                <th className={thClass + " text-end"}>Wins</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className={tdClass + " text-gray-500"}>{r.position}</td>
                  <td className={tdClass + " font-medium"}>{r.driver}</td>
                  <td className={tdClass + " text-gray-500"}>{r.nationality}</td>
                  <td className={tdClass + " text-gray-600"}>{r.team}</td>
                  <td className={tdClass + " text-end font-bold"}>{r.points}</td>
                  <td className={tdClass + " text-end text-gray-600"}>{r.wins}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No data</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Teams
  if (tab === "teams") {
    const rows: any[] = data.rows ?? [];
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{year} Constructor Standings</h2>
        <div className="overflow-x-auto">
          <table className={tabClass}>
            <thead>
              <tr>
                <th className={thClass + " w-12"}>Pos</th>
                <th className={thClass}>Team</th>
                <th className={thClass + " text-end"}>Pts</th>
                <th className={thClass + " text-end"}>Wins</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className={tdClass + " text-gray-500"}>{r.position}</td>
                  <td className={tdClass + " font-medium"}>{r.team}</td>
                  <td className={tdClass + " text-end font-bold"}>{r.points}</td>
                  <td className={tdClass + " text-end text-gray-600"}>{r.wins}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={4} className="text-center py-8 text-gray-400">No data</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
}

import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ja",
  title: "カレンダー｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "塚本隆正の予定とイベントのカレンダーです。",
});
import { getEvents, type DbEvent } from "@/lib/supabase-queries";
import { fetchGoogleEvents } from "@/lib/calendar-service";
import { LocalizedLink as Link } from "@/components/localized-link";
import CalendarPageClient from "@/components/calendar-page-client";

export const revalidate = 3600;

export default async function CalendarPage() {
  let manualEvents: DbEvent[] = [];
  let googleEvents: DbEvent[] = [];

  const results = await Promise.allSettled([
    getEvents(),
    fetchGoogleEvents(),
  ]);

  if (results[0].status === "fulfilled") {
    manualEvents = results[0].value || [];
  } else {
    console.warn("Failed to fetch manual events for calendar:", results[0].reason);
  }

  if (results[1].status === "fulfilled") {
    googleEvents = results[1].value || [];
  } else {
    console.warn("Failed to fetch google events for calendar:", results[1].reason);
  }

  const allEvents = [...manualEvents, ...googleEvents].sort((a, b) => {
    const timeA = a.start_time ? new Date(a.start_time).getTime() : 0;
    const timeB = b.start_time ? new Date(b.start_time).getTime() : 0;
    return timeA - timeB;
  });

  return (
    <div>
      <CalendarPageClient initialEvents={allEvents} />
      <div className="max-w-6xl mx-auto px-4 pb-8 text-end">
        <Link
          href="/f1-database?tab=schedule"
          className="text-xs font-bold text-blue-500 hover:underline"
        >
          → F1 DB で詳細スケジュールを見る / View detailed schedule in F1 DB / 在 F1 数据库查看详细赛程 / F1 DB에서 상세 스케줄 보기 / Ver el calendario detallado en la base de datos F1 / Voir le calendrier détaillé dans la base de données F1 / Detaillierten Kalender in der F1-Datenbank ansehen / Vedi il calendario dettagliato nel database F1 / Ver o calendário detalhado na base de dados F1 / Bekijk de gedetailleerde kalender in de F1-database / عرض الجدول التفصيلي في قاعدة بيانات F1
        </Link>
      </div>
    </div>
  );
}

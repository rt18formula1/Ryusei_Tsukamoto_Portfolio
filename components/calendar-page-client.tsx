"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { useLanguage } from "@/components/providers/language-provider";
import { SiteFooter } from "@/components/site-footer";
import type { DbEvent } from "@/lib/supabase-queries";
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths 
} from "date-fns";

export default function CalendarPageClient({ initialEvents }: { initialEvents: DbEvent[] }) {
  const { language } = useLanguage();
  const zh = language === "zh";
  const ko = language === "ko";
  const es = language === "es";
  const fr = language === "fr";
  const de = language === "de";
  const it = language === "it";
  const pt = language === "pt";
  const nl = language === "nl";
  const ar = language === "ar";
  const ru = language === "ru";
  const trLang = language === "tr";
  const plLang = language === "pl";
  const svLang = language === "sv";
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<DbEvent | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const getEventsForDay = (day: Date) => {
    return initialEvents.filter(event => isSameDay(new Date(event.start_time), day));
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-20 max-w-6xl">
        <header className="mb-6 md:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-6 md:mb-8">
            <div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tighter">{zh ? "日历" : ko ? "캘린더" : es ? "Calendario" : fr ? "Calendrier" : de ? "Kalender" : it ? "Calendario" : pt ? "Calendário" : nl ? "Kalender" : ar ? "التقويم" : ru ? "Календарь"  : trLang ? "Takvim" : plLang ? "Kalendarz" : svLang ? "Kalender": "Calendar"}</h1>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="/api/calendar/export"
                className="px-6 py-3 bg-black text-white rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
              >
                {zh ? "同步到我的日历（iCal）" : ko ? "내 캘린더에 동기화(iCal)" : es ? "Sincronizar con mi calendario (iCal)" : fr ? "Synchroniser avec mon calendrier (iCal)" : de ? "Mit meinem Kalender synchronisieren (iCal)" : it ? "Sincronizza con il mio calendario (iCal)" : pt ? "Sincronizar com o meu calendário (iCal)" : nl ? "Synchroniseren met mijn kalender (iCal)" : ar ? "المزامنة مع تقويمي (iCal)" : ru ? "Синхронизировать с моим календарём (iCal)"  : trLang ? "Takvimimle senkronize et (iCal)" : plLang ? "Synchronizuj z moim kalendarzem (iCal)" : svLang ? "Synkronisera med min kalender (iCal)": "Sync to My Calendar (iCal)"}
              </a>
            </div>
          </div>
        </header>

        <div className="bg-white border border-black/10 rounded-2xl md:rounded-[32px] overflow-hidden shadow-2xl">
          <div className="p-4 md:p-8 border-b border-black/10 flex items-center justify-between bg-gray-50/50">
            <h2 className="text-xl md:text-3xl font-black tracking-tighter uppercase">
              {format(currentDate, "MMMM yyyy")}
            </h2>
            <div className="flex gap-2">
              <button onClick={prevMonth} className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-black/10 hover:bg-black hover:text-white transition-all font-bold rtl:-scale-x-100">←</button>
              <button onClick={nextMonth} className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-black/10 hover:bg-black hover:text-white transition-all font-bold rtl:-scale-x-100">→</button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-black/10 bg-white">
            {(zh ? ["周日", "周一", "周二", "周三", "周四", "周五", "周六"] : ko ? ["일", "월", "화", "수", "목", "금", "토"] : es ? ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"] : fr ? ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"] : de ? ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] : it ? ["dom", "lun", "mar", "mer", "gio", "ven", "sab"] : pt ? ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"] : nl ? ["zo", "ma", "di", "wo", "do", "vr", "za"] : ar ? ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] : ru ? ["вс", "пн", "вт", "ср", "чт", "пт", "сб"]  : trLang ? ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"] : plLang ? ["niedz.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."] : svLang ? ["sön", "mån", "tis", "ons", "tors", "fre", "lör"]: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]).map((day) => (
              <div key={day} className="py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 bg-black/5 gap-[1px]">
            {days.map((day, idx) => {
              const dayEvents = getEventsForDay(day);
              const isCurrentMonth = isSameMonth(day, monthStart);
              const isToday = isSameDay(day, new Date());

              return (
                <div
                  key={idx}
                  className={`min-h-[60px] md:min-h-[140px] p-1 md:p-4 bg-white transition-all hover:bg-gray-50/50 ${!isCurrentMonth ? "opacity-30" : ""}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs md:text-lg font-black tracking-tighter ${isToday ? "w-6 h-6 md:w-8 md:h-8 flex items-center justify-center bg-blue-600 text-white rounded-full" : ""}`}>
                      {format(day, "d")}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {dayEvents.map((event) => (
                      <button
                        key={event.id}
                        onClick={() => setSelectedEvent(event)}
                        className={`w-full text-start text-[9px] font-black p-1.5 rounded-lg truncate border transition-all ${
                          event.source === 'google' 
                            ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100' 
                            : 'bg-black text-white border-black hover:bg-gray-800'
                        }`}
                      >
                        {event.title}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div 
            className="bg-white w-full max-w-2xl max-h-[90vh] rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-2 shrink-0 ${selectedEvent.source === 'google' ? 'bg-blue-600' : 'bg-black'}`} />
            
            <div className="overflow-y-auto flex-1 custom-scrollbar">
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-start mb-8">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${selectedEvent.source === 'google' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                    {selectedEvent.source === 'google' ? (zh ? '比赛日程' : ko ? '레이스 일정' : es ? "Calendario de carreras" : fr ? "Calendrier des courses" : de ? "Rennkalender" : it ? "Calendario delle gare" : pt ? "Calendário de corridas" : nl ? "Racekalender" : ar ? "جدول السباقات" : ru ? "Расписание гонок"  : trLang ? "Yarış Programı" : plLang ? "Harmonogram wyścigów" : svLang ? "Tävlingsschema": 'Race Schedule') : (zh ? '活动' : ko ? '이벤트' : es ? "Evento" : fr ? "Événement" : de ? "Veranstaltung" : it ? "Evento" : pt ? "Evento" : nl ? "Evenement" : ar ? "فعالية" : ru ? "Событие"  : trLang ? "Etkinlik" : plLang ? "Wydarzenie" : svLang ? "Evenemang": 'Event')}
                  </span>
                  <button onClick={() => setSelectedEvent(null)} className="text-gray-400 hover:text-black text-2xl p-2 -me-2 -mt-2 transition-colors">✕</button>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-8 leading-tight">
                  {selectedEvent.title}
                </h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-xl shrink-0">📅</div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{zh ? "日期与时间" : ko ? "날짜와 시간" : es ? "Fecha y hora" : fr ? "Date et heure" : de ? "Datum und Uhrzeit" : it ? "Data e ora" : pt ? "Data e hora" : nl ? "Datum en tijd" : ar ? "التاريخ والوقت" : ru ? "Дата и время"  : trLang ? "Tarih ve Saat" : plLang ? "Data i godzina" : svLang ? "Datum och tid": "Date & Time"}</p>
                      <p className="font-bold text-lg">
                        {format(new Date(selectedEvent.start_time), "MMMM d, yyyy @ HH:mm")}
                      </p>
                    </div>
                  </div>

                  {selectedEvent.location && (
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-xl shrink-0">📍</div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{zh ? "地点" : ko ? "장소" : es ? "Lugar" : fr ? "Lieu" : de ? "Ort" : it ? "Luogo" : pt ? "Local" : nl ? "Locatie" : ar ? "المكان" : ru ? "Место"  : trLang ? "Konum" : plLang ? "Lokalizacja" : svLang ? "Plats": "Location"}</p>
                        <p className="font-bold text-lg">{selectedEvent.location}</p>
                      </div>
                    </div>
                  )}

                  {selectedEvent.description && (
                    <div className="pt-8 border-t border-black/5">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">{zh ? "详情" : ko ? "상세" : es ? "Detalles" : fr ? "Détails" : de ? "Details" : it ? "Dettagli" : pt ? "Detalhes" : nl ? "Details" : ar ? "التفاصيل" : ru ? "Подробности"  : trLang ? "Ayrıntılar" : plLang ? "Szczegóły" : svLang ? "Detaljer": "Details"}</p>
                      <div className="text-sm text-gray-600 leading-relaxed font-medium whitespace-pre-wrap break-words">
                        {selectedEvent.description}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-black/5 bg-gray-50/50">
              <button 
                onClick={() => setSelectedEvent(null)}
                className="w-full py-4 bg-black text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl hover:bg-gray-800 transition-all shadow-xl"
              >
                {zh ? "关闭详情" : ko ? "상세 닫기" : es ? "Cerrar detalles" : fr ? "Fermer les détails" : de ? "Details schließen" : it ? "Chiudi i dettagli" : pt ? "Fechar detalhes" : nl ? "Details sluiten" : ar ? "إغلاق التفاصيل" : ru ? "Закрыть подробности"  : trLang ? "Ayrıntıları kapat" : plLang ? "Zamknij szczegóły" : svLang ? "Stäng detaljer": "Close Details"}
              </button>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}

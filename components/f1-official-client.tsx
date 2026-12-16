"use client";

import { useState, useEffect } from "react";
import { tr } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { f1OfficialApi, type F1OfficialRace, type RaceResult } from "@/lib/f1-official-api";

export default function F1OfficialClient() {
  const { language, t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [raceSchedule, setRaceSchedule] = useState<F1OfficialRace[]>([]);
  const [selectedRace, setSelectedRace] = useState<F1OfficialRace | null>(null);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'schedule' | 'race' | 'results'>('schedule');

  // 利用可能な年を取得
  useEffect(() => {
    const fetchAvailableYears = async () => {
      try {
        const years = await f1OfficialApi.getAvailableYears();
        setAvailableYears(years);
      } catch (err) {
        console.error('Error setting available years:', err);
      }
    };

    fetchAvailableYears();
  }, []);

  // レーススケジュールを取得
  useEffect(() => {
    const fetchRaceSchedule = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching F1 Official race schedule for year:', selectedYear);
        const schedule = await f1OfficialApi.getRaceSchedule(selectedYear);
        console.log('F1 Official race schedule received:', schedule.length);
        setRaceSchedule(schedule);
      } catch (err) {
        console.error('Error fetching F1 Official race schedule:', err);
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setError(`${tr(language, "データの取得に失敗しました: ", "Failed to fetch data: ", "获取数据失败：", "데이터 취득에 실패했습니다: ", "No se pudieron obtener los datos: ", "Échec de la récupération des données : ", "Datenabruf fehlgeschlagen: ", "Recupero dei dati non riuscito: ", "Falha ao buscar dados: ", "Gegevens ophalen mislukt: ", "فشل جلب البيانات: ", "Не удалось получить данные: ", "Veriler alınamadı: ", "Nie udało się pobrać danych: ", "Det gick inte att hämta data: ")}${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };

    fetchRaceSchedule();
  }, [selectedYear, language]);

  const handleRaceSelect = (race: F1OfficialRace) => {
    setSelectedRace(race);
    setActiveTab('race');
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(tr(language, "ja-JP", "en-US", "zh-CN", "ko-KR", "es-ES", "fr-FR", "de-DE", "it-IT", "pt-BR", "nl-NL", "ar-SA-u-ca-gregory", "ru-RU", "tr-TR", "pl-PL", "sv-SE"), {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const getRaceStatus = (race: F1OfficialRace) => {
    if (race.results && race.results.length > 0) {
      return {
        status: tr(language, "完了", "Completed", "已完成", "완료", "Completado", "Terminé", "Abgeschlossen", "Completato", "Concluído", "Voltooid", "اكتمل", "Завершено", "Tamamlandı", "Zakończone", "Slutfört"),
        color: 'text-green-600',
        icon: '✓'
      };
    } else {
      return {
        status: tr(language, "予定", "Scheduled", "已排期", "예정", "Programado", "Programmé", "Geplant", "Programmato", "Agendado", "Gepland", "مجدول", "Запланировано", "Planlandı", "Zaplanowane", "Schemalagt"),
        color: 'text-blue-600',
        icon: '○'
      };
    }
  };

  if (loading && raceSchedule.length === 0) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
            <p className="text-gray-600">
              {tr(language, "F1公式サイトデータを読み込み中...", "Loading F1 Official data...", "正在加载 F1 官方网站数据...", "F1 공식 사이트 데이터를 불러오는 중...", "Cargando datos del sitio oficial de F1...", "Chargement des données du site officiel F1...", "Daten der offiziellen F1-Website werden geladen...", "Caricamento dei dati del sito ufficiale di F1...", "Carregando dados do site oficial da F1...", "Gegevens van de officiële F1-website laden...", "جارٍ تحميل بيانات الموقع الرسمي لـ F1...", "Загрузка данных с официального сайта F1...", "F1 resmi site verileri yükleniyor...", "Ładowanie danych z oficjalnej strony F1...", "Laddar data från F1:s officiella webbplats...")}
            </p>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md">
            <p className="text-red-500 mb-4">{error}</p>
            <p className="text-sm text-gray-600 mb-4">
              {tr(language, "F1公式サイトデータを表示しています。安定性のため静的データを使用しています。", "Displaying F1 Official website data. Using static data for stability.", "正在显示 F1 官方网站数据。为保证稳定性，使用静态数据。", "F1 공식 사이트 데이터를 표시하고 있습니다. 안정성을 위해 정적 데이터를 사용하고 있습니다.", "Mostrando datos del sitio oficial de F1. Se usan datos estáticos por estabilidad.", "Affichage des données du site officiel F1. Des données statiques sont utilisées pour la stabilité.", "Daten der offiziellen F1-Website werden angezeigt. Zur Stabilität werden statische Daten verwendet.", "Vengono mostrati i dati del sito ufficiale di F1. Per stabilità si usano dati statici.", "Exibindo dados do site oficial da F1. Usando dados estáticos para maior estabilidade.", "Gegevens van de officiële F1-website worden weergegeven. Er worden statische gegevens gebruikt voor stabiliteit.", "يتم عرض بيانات الموقع الرسمي لـ F1. وتُستخدم بيانات ثابتة من أجل الاستقرار.", "Отображаются данные с официального сайта F1. Для стабильности используются статические данные.", "F1 resmi sitesinin verileri gösteriliyor. Kararlılık için statik veriler kullanılıyor.", "Wyświetlane są dane z oficjalnej strony F1. Dla stabilności używane są dane statyczne.", "Visar data från F1:s officiella webbplats. Statiska data används för stabilitet.")}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
            >
              {tr(language, "再読み込み", "Reload", "重新加载", "다시 불러오기", "Recargar", "Recharger", "Neu laden", "Ricarica", "Recarregar", "Opnieuw laden", "إعادة التحميل", "Перезагрузить", "Yeniden yükle", "Odśwież", "Ladda om")}
            </button>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 md:py-8">
          {/* ヘッダー */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-black mb-4">
              {tr(language, "F1 DB", "F1 DB", "F1 数据库", "F1 DB", "Base de datos F1", "Base de données F1", "F1-Datenbank", "Database F1", "Banco de dados F1", "F1-database", "قاعدة بيانات F1", "База данных F1", "F1 Veritabanı", "Baza danych F1", "F1-databas")}
            </h1>
            <p className="text-gray-600 text-base md:text-lg">
              {tr(language, "Formula 1公式サイトから取得した最新データ、レース情報、結果", "Latest Formula 1 data, race information, and results from official F1 website", "来自 F1 官方网站的最新数据、比赛信息与结果", "Formula 1 공식 사이트에서 취득한 최신 데이터, 레이스 정보, 결과", "Datos más recientes, información de carreras y resultados del sitio oficial de Formula 1", "Données les plus récentes, informations de course et résultats du site officiel Formula 1", "Aktuellste Daten, Renninformationen und Ergebnisse der offiziellen Formula-1-Website", "Dati più recenti, informazioni sulle gare e risultati dal sito ufficiale della Formula 1", "Dados mais recentes da Fórmula 1, informações das corridas e resultados do site oficial da F1", "Nieuwste Formula 1-gegevens, race-informatie en resultaten van de officiële F1-website", "أحدث بيانات Formula 1 ومعلومات السباقات والنتائج من الموقع الرسمي لـ F1", "Последние данные Formula 1, информация о гонках и результаты с официального сайта F1", "Formula 1 resmi sitesinden en güncel veriler, yarış bilgileri ve sonuçlar", "Najnowsze dane Formula 1, informacje o wyścigach i wyniki z oficjalnej strony F1", "Senaste Formula 1-data, tävlingsinformation och resultat från F1:s officiella webbplats")}
            </p>
          </div>

          {/* 年選択 */}
          <div className="mb-6">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="px-4 py-2 border border-black/10 rounded-lg bg-white text-black"
            >
              {availableYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* タブナビゲーション */}
          <div className="border-b border-black/10 mb-6">
            <div className="flex space-x-8 rtl:space-x-reverse">
              {[
                { id: 'schedule', label: tr(language, "スケジュール", "Schedule", "赛程", "스케줄", "Calendario", "Calendrier", "Kalender", "Calendario", "Calendário", "Kalender", "الجدول", "Расписание", "Program", "Harmonogram", "Schema") },
                { id: 'race', label: tr(language, "レース詳細", "Race Details", "比赛详情", "레이스 상세", "Detalles de la carrera", "Détails de la course", "Renndetails", "Dettagli della gara", "Detalhes da corrida", "Racedetails", "تفاصيل السباق", "Детали гонки", "Yarış Ayrıntıları", "Szczegóły wyścigu", "Tävlingsdetaljer") },
                { id: 'results', label: tr(language, "結果", "Results", "结果", "결과", "Resultados", "Résultats", "Ergebnisse", "Risultati", "Resultados", "Resultaten", "النتائج", "Результаты", "Sonuçlar", "Wyniki", "Resultat") },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-3 px-1 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-black text-black font-black'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                  disabled={tab.id !== 'schedule' && !selectedRace}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* スケジュールタブ */}
          {activeTab === 'schedule' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-black mb-4">
                {selectedYear} {tr(language, "F1シーズンスケジュール", "F1 Season Schedule", "F1 赛季赛程", "F1 시즌 스케줄", "Calendario de la temporada de F1", "Calendrier de la saison de F1", "F1-Saisonkalender", "Calendario della stagione F1", "Calendário da temporada de F1", "F1-seizoenskalender", "جدول موسم F1", "Расписание сезона F1", "F1 Sezon Programı", "Harmonogram sezonu F1", "F1-säsongsschema")}
              </h2>
              <div className="grid gap-4">
                {raceSchedule.map((race) => {
                  const raceStatus = getRaceStatus(race);
                  return (
                    <div
                      key={`${selectedYear}-${race.round}`}
                      onClick={() => handleRaceSelect(race)}
                      className="border border-black/10 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                            <span className={`text-lg font-black ${raceStatus.color}`}>
                              {raceStatus.icon}
                            </span>
                            <h3 className="font-black text-lg">{race.name}</h3>
                            <span className={`text-sm font-medium ${raceStatus.color}`}>
                              {raceStatus.status}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm mb-1">
                            {race.location} • {race.country}
                          </p>
                          {race.results && race.results.length > 0 && (
                            <p className="text-sm text-gray-500">
                              {tr(language, "優勝: ", "Winner: ", "冠军：", "우승: ", "Ganador: ", "Vainqueur : ", "Sieger: ", "Vincitore: ", "Vencedor: ", "Winnaar: ", "الفائز: ", "Победитель: ", "Kazanan: ", "Zwycięzca: ", "Vinnare: ")}
                              {race.results[0].name} ({race.results[0].code})
                            </p>
                          )}
                        </div>
                        <div className="mt-2 md:mt-0 text-end">
                          <p className="text-sm text-gray-500">
                            Round {race.round}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatDate(race.date)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* レース詳細タブ */}
          {activeTab === 'race' && selectedRace && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black mb-2">{selectedRace.name}</h2>
                <p className="text-gray-600">
                  {selectedRace.location} • {selectedRace.country}
                </p>
                <p className="text-gray-500 text-sm">
                  Round {selectedRace.round} • {formatDate(selectedRace.date)}
                </p>
                <div className="mt-2">
                  <a 
                    href={selectedRace.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm underline"
                  >
                    {tr(language, "公式サイトで見る", "View on Official Site", "在官方网站查看", "공식 사이트에서 보기", "Ver en el sitio oficial", "Voir sur le site officiel", "Auf der offiziellen Website ansehen", "Vedi sul sito ufficiale", "Ver no site oficial", "Bekijk op de officiële website", "المشاهدة على الموقع الرسمي", "Смотреть на официальном сайте", "Resmi sitede görüntüle", "Zobacz na oficjalnej stronie", "Visa på den officiella webbplatsen")}
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-black text-lg mb-3">
                  {tr(language, "レース情報", "Race Information", "比赛信息", "레이스 정보", "Información de la carrera", "Informations sur la course", "Renninformationen", "Informazioni sulle gare", "Informações da corrida", "Race-informatie", "معلومات السباق", "Информация о гонке", "Yarış Bilgileri", "Informacje o wyścigu", "Tävlingsinformation")}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium">{tr(language, "開催日", "Date", "举办日期", "개최일", "Fecha", "Date", "Datum", "Data", "Data", "Datum", "التاريخ", "Дата", "Tarih", "Data", "Datum")}</p>
                    <p className="text-gray-600">{formatDate(selectedRace.date)}</p>
                  </div>
                  <div>
                    <p className="font-medium">{tr(language, "場所", "Location", "地点", "장소", "Lugar", "Lieu", "Ort", "Luogo", "Local", "Locatie", "المكان", "Место", "Konum", "Lokalizacja", "Plats")}</p>
                    <p className="text-gray-600">{selectedRace.location}</p>
                  </div>
                  <div>
                    <p className="font-medium">{tr(language, "国", "Country", "国家", "국가", "País", "Pays", "Land", "Paese", "País", "Land", "الدولة", "Страна", "Ülke", "Kraj", "Land")}</p>
                    <p className="text-gray-600">{selectedRace.country}</p>
                  </div>
                  <div>
                    <p className="font-medium">{tr(language, "ラウンド", "Round", "轮次", "라운드", "Ronda", "Manche", "Lauf", "Round", "Etapa", "Ronde", "الجولة", "Этап", "Tur", "Runda", "Omgång")}</p>
                    <p className="text-gray-600">{selectedRace.round}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 結果タブ */}
          {activeTab === 'results' && selectedRace && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black">
                {tr(language, "レース結果", "Race Results", "比赛结果", "레이스 결과", "Resultados de la carrera", "Résultats de la course", "Rennergebnisse", "Risultati delle gare", "Resultados da corrida", "Raceresultaten", "نتائج السباق", "Результаты гонки", "Yarış Sonuçları", "Wyniki wyścigu", "Tävlingsresultat")}
              </h2>
              
              {selectedRace.results && selectedRace.results.length > 0 ? (
                <div className="space-y-4">
                  {/* 表彰台 */}
                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg">
                    <h3 className="font-black text-lg mb-4">
                      {tr(language, "表彰台", "Podium", "领奖台", "포디움", "Podio", "Podium", "Podium", "Podio", "Pódio", "Podium", "منصة التتويج", "Подиум", "Podyum", "Podium", "Podium")}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* 1位 */}
                      <div className="text-center">
                        <div className="text-4xl mb-2">🥇</div>
                        <div className="font-black text-lg">{selectedRace.results[0].name}</div>
                        <div className="text-sm text-gray-600">{selectedRace.results[0].code}</div>
                        <div className="text-sm font-medium">{selectedRace.results[0].time}</div>
                        <div className="text-xs text-gray-500">{selectedRace.results[0].team}</div>
                        <div className="text-xs font-medium text-gray-700">{selectedRace.results[0].points} pts</div>
                      </div>
                      
                      {/* 2位 */}
                      {selectedRace.results[1] && (
                        <div className="text-center">
                          <div className="text-4xl mb-2">🥈</div>
                          <div className="font-black text-lg">{selectedRace.results[1].name}</div>
                          <div className="text-sm text-gray-600">{selectedRace.results[1].code}</div>
                          <div className="text-sm font-medium">{selectedRace.results[1].time}</div>
                          <div className="text-xs text-gray-500">{selectedRace.results[1].team}</div>
                          <div className="text-xs font-medium text-gray-700">{selectedRace.results[1].points} pts</div>
                        </div>
                      )}
                      
                      {/* 3位 */}
                      {selectedRace.results[2] && (
                        <div className="text-center">
                          <div className="text-4xl mb-2">🥉</div>
                          <div className="font-black text-lg">{selectedRace.results[2].name}</div>
                          <div className="text-sm text-gray-600">{selectedRace.results[2].code}</div>
                          <div className="text-sm font-medium">{selectedRace.results[2].time}</div>
                          <div className="text-xs text-gray-500">{selectedRace.results[2].team}</div>
                          <div className="text-xs font-medium text-gray-700">{selectedRace.results[2].points} pts</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 完全な結果リスト */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="font-black text-lg mb-4">
                      {tr(language, "完全な結果", "Full Results", "完整结果", "전체 결과", "Resultados completos", "Résultats complets", "Vollständige Ergebnisse", "Risultati completi", "Resultados completos", "Volledige resultaten", "النتائج الكاملة", "Полные результаты", "Tüm Sonuçlar", "Pełne wyniki", "Fullständiga resultat")}
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-start py-2 px-3">Pos</th>
                            <th className="text-start py-2 px-3">Driver</th>
                            <th className="text-start py-2 px-3">Team</th>
                            <th className="text-start py-2 px-3">Time</th>
                            <th className="text-start py-2 px-3">Points</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedRace.results.map((result) => (
                            <tr key={result.position} className="border-b border-gray-100 hover:bg-gray-100">
                              <td className="py-2 px-3 font-medium">{result.position}</td>
                              <td className="py-2 px-3">
                                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                  <span className="font-medium">{result.name}</span>
                                  <span className="text-gray-500 text-xs">({result.code})</span>
                                </div>
                              </td>
                              <td className="py-2 px-3 text-gray-600">{result.team}</td>
                              <td className="py-2 px-3 text-gray-600">{result.time}</td>
                              <td className="py-2 px-3 font-medium">{result.points}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    {tr(language, "このレースはまだ開催されていません", "This race has not been held yet", "这场比赛尚未举行", "이 레이스는 아직 개최되지 않았습니다", "Esta carrera aún no se ha celebrado", "Cette course n'a pas encore eu lieu", "Dieses Rennen hat noch nicht stattgefunden", "Questa gara non si è ancora svolta", "Esta corrida ainda não foi realizada", "Deze race is nog niet verreden", "لم يُقم هذا السباق بعد", "Эта гонка ещё не состоялась", "Bu yarış henüz yapılmadı", "Ten wyścig jeszcze się nie odbył", "Den här tävlingen har ännu inte hållits")}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

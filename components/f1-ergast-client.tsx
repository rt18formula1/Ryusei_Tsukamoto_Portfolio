"use client";

import { useState, useEffect } from "react";
import { tr } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { ergastApi, type Race, type Driver, type Result } from "@/lib/ergast-api";

export default function F1ErgastClient() {
  const { language, t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [raceSchedule, setRaceSchedule] = useState<Race[]>([]);
  const [selectedRace, setSelectedRace] = useState<Race | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'schedule' | 'race' | 'drivers' | 'results'>('schedule');

  // 利用可能な年を取得
  useEffect(() => {
    const fetchAvailableYears = async () => {
      try {
        const currentYear = new Date().getFullYear();
        const years = [];
        // 1950年から現在までの年を生成
        for (let year = currentYear; year >= 1950; year--) {
          years.push(year);
        }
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
        console.log('Fetching race schedule for year:', selectedYear);
        const schedule = await ergastApi.getRaceSchedule(selectedYear);
        console.log('Race schedule received:', schedule.length);
        setRaceSchedule(schedule);
      } catch (err) {
        console.error('Error fetching race schedule:', err);
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setError(`${tr(language, "データの取得に失敗しました: ", "Failed to fetch data: ", "获取数据失败：", "데이터 취득에 실패했습니다: ", "No se pudieron obtener los datos: ", "Échec de la récupération des données : ", "Datenabruf fehlgeschlagen: ", "Recupero dei dati non riuscito: ", "Falha ao buscar dados: ", "Gegevens ophalen mislukt: ", "فشل جلب البيانات: ", "Не удалось получить данные: ", "Veriler alınamadı: ", "Nie udało się pobrać danych: ", "Det gick inte att hämta data: ")}${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };

    fetchRaceSchedule();
  }, [selectedYear, language]);

  // 選択されたレースの結果を取得
  useEffect(() => {
    if (selectedRace) {
      const fetchRaceResults = async () => {
        try {
          setLoading(true);
          setError(null);
          console.log('Fetching race results for:', selectedRace.raceName);
          
          const raceResults = await ergastApi.getRaceResults(selectedYear, parseInt(selectedRace.round));
          console.log('Results received:', raceResults.length);
          
          setResults(raceResults);
        } catch (err) {
          console.error('Error fetching race results:', err);
          const errorMessage = err instanceof Error ? err.message : 'Unknown error';
          setError(`${tr(language, "レース結果の取得に失敗しました: ", "Failed to fetch race results: ", "获取比赛结果失败：", "레이스 결과 취득에 실패했습니다: ", "No se pudieron obtener los resultados de la carrera: ", "Échec de la récupération des résultats de la course : ", "Abruf der Rennergebnisse fehlgeschlagen: ", "Impossibile recuperare i risultati della gara: ", "Falha ao buscar os resultados da corrida: ", "Raceresultaten ophalen mislukt: ", "فشل جلب نتائج السباق: ", "Не удалось получить результаты гонки: ", "Yarış sonuçları alınamadı: ", "Nie udało się pobrać wyników wyścigu: ", "Det gick inte att hämta tävlingsresultat: ")}${errorMessage}`);
        } finally {
          setLoading(false);
        }
      };

      fetchRaceResults();
    }
  }, [selectedRace, selectedYear, language]);

  const handleRaceSelect = (race: Race) => {
    setSelectedRace(race);
    setActiveTab('race');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(tr(language, "ja-JP", "en-US", "zh-CN", "ko-KR", "es-ES", "fr-FR", "de-DE", "it-IT", "pt-BR", "nl-NL", "ar-SA-u-ca-gregory", "ru-RU", "tr-TR", "pl-PL", "sv-SE"), {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (time: any) => {
    if (!time) return '-';
    if (time.time) return time.time;
    if (time.millis) return `${(parseFloat(time.millis) / 1000).toFixed(3)}s`;
    return '-';
  };

  if (loading && raceSchedule.length === 0) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
            <p className="text-gray-600">
              {tr(language, "F1データを読み込み中...", "Loading F1 data...", "正在加载 F1 数据...", "F1 데이터를 불러오는 중...", "Cargando datos de F1...", "Chargement des données F1...", "F1-Daten werden geladen...", "Caricamento dei dati F1...", "Carregando dados de F1...", "F1-gegevens laden...", "جارٍ تحميل بيانات F1...", "Загрузка данных F1...", "F1 verileri yükleniyor...", "Ładowanie danych F1...", "Laddar F1-data...")}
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
              {tr(language, "フォールバックデータを表示しています。Ergast APIに接続できませんでした。", "Displaying fallback data. Could not connect to Ergast API.", "正在显示备用数据。无法连接 Ergast API。", "폴백 데이터를 표시하고 있습니다. Ergast API에 연결할 수 없었습니다.", "Mostrando datos de reserva. No se pudo conectar con la API de Ergast.", "Affichage des données de secours. Impossible de se connecter à l'API Ergast.", "Fallback-Daten werden angezeigt. Verbindung zur Ergast-API nicht möglich.", "Vengono mostrati dati di riserva. Impossibile collegarsi all'API Ergast.", "Exibindo dados alternativos. Não foi possível conectar à API Ergast.", "Fallbackgegevens worden weergegeven. Verbinden met de Ergast API is mislukt.", "يتم عرض بيانات احتياطية. تعذر الاتصال بـ Ergast API.", "Отображаются резервные данные. Не удалось подключиться к Ergast API.", "Yedek veriler gösteriliyor. Ergast API'ye bağlanılamadı.", "Wyświetlane są dane zastępcze. Nie udało się połączyć z Ergast API.", "Visar reservdata. Det gick inte att ansluta till Ergast API.")}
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
              {tr(language, "Formula 1の歴史的データ、ドライバー情報、レース結果（Ergast API）", "Historical Formula 1 data, driver information, and race results (Ergast API)", "一级方程式历史数据、车手信息与比赛结果（Ergast API）", "Formula 1의 역사적 데이터, 드라이버 정보, 레이스 결과(Ergast API)", "Datos históricos de Formula 1, información de pilotos y resultados de carreras (API de Ergast)", "Données historiques de Formula 1, informations sur les pilotes et résultats de course (API Ergast)", "Historische Formula-1-Daten, Fahrerinformationen und Rennergebnisse (Ergast-API)", "Dati storici di Formula 1, informazioni sui piloti e risultati delle gare (API Ergast)", "Dados históricos da Fórmula 1, informações dos pilotos e resultados das corridas (API Ergast)", "Historische Formula 1-gegevens, coureursinformatie en raceresultaten (Ergast API)", "بيانات Formula 1 التاريخية ومعلومات السائقين ونتائج السباقات (Ergast API)", "Исторические данные Formula 1, информация о пилотах и результаты гонок (Ergast API)", "Formula 1'in tarihsel verileri, pilot bilgileri ve yarış sonuçları (Ergast API)", "Historyczne dane Formula 1, informacje o kierowcach i wyniki wyścigów (Ergast API)", "Historiska Formula 1-data, förarinformation och tävlingsresultat (Ergast API)")}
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
                {raceSchedule.map((race) => (
                  <div
                    key={`${race.season}-${race.round}`}
                    onClick={() => handleRaceSelect(race)}
                    className="border border-black/10 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="font-black text-lg mb-1">{race.raceName}</h3>
                        <p className="text-gray-600 text-sm">
                          {race.Circuit.circuitName}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          {race.Circuit.Location.locality} • {race.Circuit.Location.country}
                        </p>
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
                ))}
              </div>
            </div>
          )}

          {/* レース詳細タブ */}
          {activeTab === 'race' && selectedRace && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black mb-2">{selectedRace.raceName}</h2>
                <p className="text-gray-600">
                  {selectedRace.Circuit.circuitName}
                </p>
                <p className="text-gray-500 text-sm">
                  {selectedRace.Circuit.Location.locality} • {selectedRace.Circuit.Location.country}
                </p>
                <p className="text-gray-500 text-sm">
                  Round {selectedRace.round} • {formatDate(selectedRace.date)}
                </p>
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
                    <p className="font-medium">{tr(language, "サーキット", "Circuit", "赛道", "서킷", "Circuito", "Circuit", "Rennstrecke", "Circuito", "Circuito", "Circuit", "الحلبة", "Трасса", "Pist", "Tor", "Bana")}</p>
                    <p className="text-gray-600">{selectedRace.Circuit.circuitName}</p>
                  </div>
                  <div>
                    <p className="font-medium">{tr(language, "場所", "Location", "地点", "장소", "Lugar", "Lieu", "Ort", "Luogo", "Local", "Locatie", "المكان", "Место", "Konum", "Lokalizacja", "Plats")}</p>
                    <p className="text-gray-600">{selectedRace.Circuit.Location.locality}</p>
                  </div>
                  <div>
                    <p className="font-medium">{tr(language, "国", "Country", "国家", "국가", "País", "Pays", "Land", "Paese", "País", "Land", "الدولة", "Страна", "Ülke", "Kraj", "Land")}</p>
                    <p className="text-gray-600">{selectedRace.Circuit.Location.country}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 結果タブ */}
          {activeTab === 'results' && selectedRace && results.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black">
                {tr(language, "レース結果", "Race Results", "比赛结果", "레이스 결과", "Resultados de la carrera", "Résultats de la course", "Rennergebnisse", "Risultati delle gare", "Resultados da corrida", "Raceresultaten", "نتائج السباق", "Результаты гонки", "Yarış Sonuçları", "Wyniki wyścigu", "Tävlingsresultat")}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-black/10">
                      <th className="text-start py-3 px-4 font-black text-sm">POS</th>
                      <th className="text-start py-3 px-4 font-black text-sm">
                        {tr(language, "ドライバー", "Driver", "车手", "드라이버", "Piloto", "Pilote", "Fahrer", "Piloti", "Piloto", "Coureur", "السائق", "Пилот", "Pilot", "Kierowca", "Förare")}
                      </th>
                      <th className="text-start py-3 px-4 font-black text-sm">
                        {tr(language, "チーム", "Team", "车队", "팀", "Equipo", "Équipe", "Team", "Squadre", "Equipe", "Team", "الفريق", "Команда", "Takım", "Zespół", "Team")}
                      </th>
                      <th className="text-start py-3 px-4 font-black text-sm">GRID</th>
                      <th className="text-end py-3 px-4 font-black text-sm">PTS</th>
                      <th className="text-end py-3 px-4 font-black text-sm">TIME</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results
                      .sort((a, b) => parseInt(a.position) - parseInt(b.position))
                      .map((result) => (
                        <tr key={`${result.Driver.driverId}-${result.position}`} className="border-b border-black/5">
                          <td className="py-3 px-4 font-medium">{result.position}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                              <span className="font-medium">
                                {result.Driver.givenName} {result.Driver.familyName}
                              </span>
                              <span className="text-xs text-gray-500">#{result.Driver.permanentNumber}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{result.Constructor.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{result.grid}</td>
                          <td className="py-3 px-4 text-end font-medium">{result.points}</td>
                          <td className="py-3 px-4 text-end text-sm text-gray-600">{formatTime(result.time)}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

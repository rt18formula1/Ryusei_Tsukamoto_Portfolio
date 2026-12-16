"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { tr } from "@/lib/i18n";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";

type Locale = "ja" | "en" | "zh" | "ko" | "es";

const records = [
  { date: "2023.07", title: { ja: "rt18_formula1 / rt18_formula1_x", en: "rt18_formula1 / rt18_formula1_x", zh: "rt18_formula1 / rt18_formula1_x", ko: "rt18_formula1 / rt18_formula1_x", es: "rt18_formula1 / rt18_formula1_x" }, text: { ja: "F1のニュース・レース情報とイラストを発信する活動を開始。InstagramとXを中心に公開記録を積み上げる。", en: "Started publishing F1 news, race information, and illustrations, building a public archive through Instagram and X.", zh: "开始发布 F1 新闻、比赛信息与插画，通过 Instagram 与 X 积累公开记录。", ko: "F1 뉴스·레이스 정보와 일러스트를 발신하는 활동을 시작. Instagram과 X를 중심으로 공개 기록을 쌓아 올린다.", es: "Comenzó a publicar noticias de F1, información de carreras e ilustraciones, creando un archivo público a través de Instagram y X." }, href: "/links" },
  { date: "2024.11", title: { ja: "Instagram @finedayplus_officialを開設", en: "Opened Instagram @finedayplus_official", zh: "开设 Instagram @finedayplus_official", ko: "Instagram @finedayplus_official 개설", es: "Apertura de Instagram @finedayplus_official" }, text: { ja: "Fine Day Plusの公式Instagramを開設。学生3人のバンド活動と演奏・制作の公開記録を始める。", en: "Opened the official Fine Day Plus Instagram and began publishing the band's performance and production record.", zh: "开设 Fine Day Plus 官方 Instagram，开始发布这支三人学生乐队的演出与制作记录。", ko: "Fine Day Plus 공식 Instagram을 개설. 학생 3인 밴드 활동과 연주·제작의 공개 기록을 시작.", es: "Abrió el Instagram oficial de Fine Day Plus y comenzó a publicar el registro de actuaciones y producción de la banda." }, href: "/disciplines/musician" },
  { date: "2025.03", title: { ja: "Instagram @rt18_musicを開設", en: "Opened Instagram @rt18_music", zh: "开设 Instagram @rt18_music", ko: "Instagram @rt18_music 개설", es: "Apertura de Instagram @rt18_music" }, text: { ja: "音楽活動を記録するInstagramアカウントを開設。楽器、録音、制作過程を公開する。", en: "Opened an Instagram account for documenting music activity, including instruments, recording, and production.", zh: "开设用于记录音乐活动的 Instagram 账号，发布乐器、录音与制作过程。", ko: "음악 활동을 기록하는 Instagram 계정을 개설. 악기, 녹음, 제작 과정을 공개.", es: "Abrió una cuenta de Instagram para documentar la actividad musical, incluidos instrumentos, grabación y producción." }, href: "/disciplines/musician" },
  { date: "2025.06", title: { ja: "GitHub / rt18formula1", en: "GitHub / rt18formula1", zh: "GitHub / rt18formula1", ko: "GitHub / rt18formula1", es: "GitHub / rt18formula1" }, text: { ja: "rt18formula1名義のGitHubアカウントを開設。以後のWebサービスと開発記録を公開リポジトリとして整理する。", en: "Opened the rt18formula1 GitHub account and began organizing web services and development records as public repositories.", zh: "开设 rt18formula1 名义的 GitHub 账号，此后将 Web 服务与开发记录整理为公开仓库。", ko: "rt18formula1 명의의 GitHub 계정을 개설. 이후 웹 서비스와 개발 기록을 공개 저장소로 정리.", es: "Abrió la cuenta de GitHub rt18formula1 y comenzó a organizar servicios web y registros de desarrollo como repositorios públicos." }, href: "https://github.com/rt18formula1" },
  { date: "2025.10", title: { ja: "rt18_formula1_xを公開", en: "Published rt18_formula1_x on X", zh: "在 X 公开 rt18_formula1_x", ko: "X에 rt18_formula1_x 공개", es: "Publicación de rt18_formula1_x en X" }, text: { ja: "公開プロフィールに記録されたJoined October 2025を基準に、XでF1イラストとニュースの発信を継続。", en: "Continued publishing F1 illustrations and news on X; the public profile records the account as joined in October 2025.", zh: "继续在 X 发布 F1 插画与新闻；公开资料显示该账号于 2025 年 10 月加入。", ko: "공개 프로필에 기록된 Joined October 2025를 기준으로 X에서 F1 일러스트와 뉴스 발신을 계속.", es: "Continuó publicando ilustraciones y noticias de F1 en X; el perfil público registra la cuenta como creada en octubre de 2025." }, href: "/links" },
  { date: "2025", title: { ja: "Instagram @rt18.devを開設", en: "Opened Instagram @rt18.dev", zh: "开设 Instagram @rt18.dev", ko: "Instagram @rt18.dev 개설", es: "Apertura de Instagram @rt18.dev" }, text: { ja: "Webツールと個人開発の公開記録をまとめる開発者アカウントを開設。", en: "Opened a developer account for publishing web tools and side-project work.", zh: "开设开发者账号，汇总 Web 工具与个人开发的公开记录。", ko: "웹 도구와 개인 개발의 공개 기록을 모으는 개발자 계정을 개설.", es: "Abrió una cuenta de desarrollador para publicar herramientas web y proyectos personales." }, href: "/portfolio/developer" },
  { date: "2025–2026", title: { ja: "rt18.devとして開発を拡張", en: "Expanded development as rt18.dev", zh: "以 rt18.dev 扩展开发活动", ko: "rt18.dev로 개발 확장", es: "Ampliación del desarrollo como rt18.dev" }, text: { ja: "F1サイト、カレンダー、生成ツールなど、公開Webサービスの制作・運用へ活動を拡張。", en: "Expanded into building and operating public web services, including F1 sites, calendars, and generator tools.", zh: "扩展至公开 Web 服务的制作与运营，包括 F1 网站、日历与生成工具。", ko: "F1 사이트, 캘린더, 생성 도구 등 공개 웹 서비스의 제작·운영으로 활동을 확장.", es: "Se amplió a la creación y operación de servicios web públicos, incluidos sitios de F1, calendarios y herramientas generadoras." }, href: "/portfolio/developer" },
  { date: "2026 上期", title: { ja: "calender-generatorを公開", en: "Released calender-generator", zh: "发布 calender-generator", ko: "calender-generator 공개", es: "Publicación de calender-generator" }, text: { ja: "画像と年月から、フォトフレームや壁紙向けのカレンダー画像を生成・書き出しできるWebツールを公開。", en: "Released a web tool that generates and exports calendar artwork from an image, year, month, and layout template.", zh: "发布了一款 Web 工具，可根据图片、年月与模板生成并导出适用于相框与壁纸的日历图片。", ko: "이미지와 연월로부터 포토프레임이나 배경화면용 캘린더 이미지를 생성·내보낼 수 있는 웹 도구를 공개.", es: "Publicó una herramienta web que genera y exporta imágenes de calendario a partir de una imagen, año, mes y plantilla de diseño." }, href: "/portfolio/developer" },
  { date: "2026 上期", title: { ja: "nasu-calendarを公開", en: "Released nasu-calendar", zh: "发布 nasu-calendar", ko: "nasu-calendar 공개", es: "Publicación de nasu-calendar" }, text: { ja: "株式会社pedanticの動画投稿予定をGoogle Calendarで一覧・購読できる公開カレンダーを実装。", en: "Built a public calendar for browsing and subscribing to 株式会社pedantic's video publishing schedule through Google Calendar.", zh: "实现了可通过 Google Calendar 查看与订阅株式会社pedantic视频发布日程的公开日历。", ko: "주식회사 pedantic의 영상 게시 일정을 Google Calendar로 목록 확인·구독할 수 있는 공개 캘린더를 구현.", es: "Creó un calendario público para consultar y suscribirse al horario de publicación de vídeos de 株式会社pedantic a través de Google Calendar." }, href: "/portfolio/developer" },
  { date: "2026 上期", title: { ja: "Meteora Creator Studioを開発", en: "Developed Meteora Creator Studio", zh: "开发 Meteora Creator Studio", ko: "Meteora Creator Studio 개발", es: "Desarrollo de Meteora Creator Studio" }, text: { ja: "レイヤー、ツール、パネルを備えたプロ向けクリエイティブスイートの開発を開始。", en: "Started developing a professional creative suite built around layers, tools, and dockable panels.", zh: "开始开发一款以图层、工具与可停靠面板为核心的专业创意套件。", ko: "레이어, 도구, 패널을 갖춘 프로용 크리에이티브 스위트 개발을 시작.", es: "Comenzó a desarrollar una suite creativa profesional basada en capas, herramientas y paneles acoplables." }, href: "/portfolio/developer" },
  { date: "2026.04", title: { ja: "Instagram @rt18_photoを開設", en: "Opened Instagram @rt18_photo", zh: "开设 Instagram @rt18_photo", ko: "Instagram @rt18_photo 개설", es: "Apertura de Instagram @rt18_photo" }, text: { ja: "写真撮影・ビジュアルストーリーテリングを記録するInstagramアカウントを開設。写真作品の公開を始める。", en: "Opened an Instagram account for photography and visual storytelling, sharing photo works.", zh: "开设用于记录摄影与视觉叙事的 Instagram 账号，开始发布摄影作品。", ko: "사진 촬영·비주얼 스토리텔링을 기록하는 Instagram 계정을 개설. 사진 작품 공개를 시작.", es: "Abrió una cuenta de Instagram para fotografía y narración visual, compartiendo obras fotográficas." }, href: "/disciplines/photographer/rt18-photo" },
  { date: "2026.08–09", title: { ja: "Portfolio Mapを制作", en: "Built the Portfolio Map", zh: "制作 Portfolio Map", ko: "Portfolio Map 제작", es: "Creación del Portfolio Map" }, text: { ja: "複数の活動Identityと公開した制作物をつなぎ、F1・音楽・開発を横断して閲覧できるPortfolio Mapを制作。", en: "Built a Portfolio Map connecting public releases across F1, music, and software.", zh: "制作了 Portfolio Map，连接活动名义与已公开作品，可跨 F1、音乐与开发领域浏览。", ko: "여러 활동 아이덴티티와 공개한 제작물을 연결해 F1·음악·개발을 가로질러 볼 수 있는 Portfolio Map을 제작.", es: "Creó un Portfolio Map que conecta publicaciones de F1, música y software." }, href: "/profile" },
];

const copy = {
  ja: { label: "プロフィール", name: "塚本隆正", alias: "Ryusei Tsukamoto", intro: "2010年石川県生まれ。クリエイター。角川ドワンゴ学園S高等学校に在学。Fine Day Plusに所属。2023年7月にrt18_formula1としてF1を中心とした情報やイラストの発信活動を始める。以降、rt18_photoとしての写真撮影、rt18_musicとしての音楽活動、rt18.devとしてのWeb開発などマルチにクリエイター活動を行っている。", full: "プロフィール全文", record: "活動の記録", hint: "スクロールして辿る", details: "詳細を見る" },
  en: { label: "Profile", name: "Ryusei Tsukamoto", alias: "塚本隆正", intro: "Born in Ishikawa in 2010. Creator. Currently attending S High School at Kadokawa Dwango Academy and a member of Fine Day Plus. In July 2023, he began publishing F1-related information and illustrations as rt18_formula1. Since then, he has continued working across creative fields, including photography as rt18_photo, music as rt18_music, and web development as rt18.dev.", full: "Full profile", record: "Activity record", hint: "Scroll to explore", details: "Read more" },
  zh: { label: "个人简介", name: "塚本隆正", alias: "Ryusei Tsukamoto", intro: "2010年生于石川县。创作者。就读于角川多玩国学园 S 高等学校，所属 Fine Day Plus。2023年7月起以 rt18_formula1 名义发布以 F1 为中心的信息与插画。此后持续进行多领域创作，包括以 rt18_photo 进行摄影、以 rt18_music 进行音乐活动、以 rt18.dev 进行 Web 开发。", full: "完整简介", record: "活动记录", hint: "滚动浏览", details: "查看详情" },
  ko: { label: "프로필", name: "츠카모토 류세이", alias: "Ryusei Tsukamoto", intro: "2010년 이시카와현 출생. 크리에이터. 가도카와 드왕고 학원 S고등학교 재학 중. Fine Day Plus 소속. 2023년 7월 rt18_formula1로서 F1을 중심으로 한 정보와 일러스트 발신 활동을 시작. 이후 rt18_photo로서의 사진 촬영, rt18_music으로서의 음악 활동, rt18.dev로서의 웹 개발 등 멀티 크리에이터 활동을 하고 있다.", full: "프로필 전문", record: "활동 기록", hint: "스크롤하여 둘러보기", details: "자세히 보기" },
  es: { label: "Perfil", name: "Ryusei Tsukamoto", alias: "塚本隆正", intro: "Nacido en Ishikawa en 2010. Creador. Actualmente estudia en S High School de Kadokawa Dwango Academy y es miembro de Fine Day Plus. En julio de 2023 comenzó a publicar información e ilustraciones relacionadas con la F1 como rt18_formula1. Desde entonces ha seguido trabajando en distintos ámbitos creativos, incluida la fotografía como rt18_photo, la música como rt18_music y el desarrollo web como rt18.dev.", full: "Perfil completo", record: "Registro de actividad", hint: "Desplázate para explorar", details: "Leer más" },
};

function RecordScroller({ locale, details }: { locale: Locale; details: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const viewport = viewportRef.current;
      const elapsed = now - last;
      last = now;
      if (viewport && !hovered && !interacting) {
        const midpoint = viewport.scrollHeight / 2;
        viewport.scrollTop += elapsed * 0.018;
        if (viewport.scrollTop >= midpoint) viewport.scrollTop -= midpoint;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hovered, interacting]);

  const handleUserScroll = () => {
    setInteracting(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setInteracting(false), 1800);
  };

  return <div ref={viewportRef} className="record-scroll" aria-label={tr(locale, "活動歴の縦スクロール", "Activity history (scrolling)", "活动经历（可滚动）", "활동 이력(스크롤)", "Historial de actividad (desplazable)")} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onWheel={handleUserScroll} onTouchStart={() => setInteracting(true)} onTouchEnd={() => setInteracting(false)}>{[...records, ...records].map((item, index) => <article key={`${item.date}-${index}`} aria-hidden={index >= records.length} className="record-entry relative py-7 pl-8 first:pt-0 sm:pl-12"><p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600">{locale === "en" ? item.date.replace("上期", "H1") : locale === "ko" ? item.date.replace("上期", "상반기") : locale === "es" ? item.date.replace("上期", "1.er semestre") : item.date}</p><h4 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">{item.title[locale]}</h4><p className="mt-3 max-w-2xl text-sm leading-7 text-black/60">{item.text[locale]}</p><span className="mt-4 inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] text-black/35">{details} <ArrowUpRight size={13} /></span></article>)}</div>;
}

export function PortfolioLowerSection() {
  const { language: locale, localize } = useLanguage();
  const text = copy[locale];
  return (
    <section id="profile" className="bg-white" aria-label="Ryusei Tsukamoto profile">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-3xl"><p className="text-[10px] font-black uppercase tracking-[0.28em] text-black/40">{text.label}</p><h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">{text.name}</h2><p className="mt-2 text-sm font-medium tracking-wide text-black/45">{text.alias}</p><p className="mt-8 text-base leading-8 text-black/70 sm:text-lg sm:leading-9">{text.intro}</p><Link href={localize("/profile")} className="mt-7 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-blue-600 transition hover:text-blue-800">{text.full} <ArrowUpRight size={14} /></Link></div>
          <LanguageSwitcher />
        </div>
        <div className="mt-24 sm:mt-32"><div className="mb-8 flex items-end justify-between"><div><p className="text-[10px] font-black uppercase tracking-[0.28em] text-black/40">Personal record</p><h3 className="mt-4 text-2xl font-black tracking-tight sm:text-4xl">{text.record}</h3></div><span className="text-[10px] font-black uppercase tracking-[0.2em] text-black/35">{text.hint} ↕</span></div><div className="relative ml-1 border-l border-black/15 pl-7 sm:pl-12"><RecordScroller locale={locale} details={text.details} /></div></div>
      </div>
    </section>
  );
}

import React from "react";
import { headers } from "next/headers";
import { languageFromPathname } from "@/lib/i18n";

const COPY = {
  ja: {
    title: "塚本隆正（Ryusei Tsukamoto）ポートフォリオ - AIクロールガイド",
    intro:
      "このページは、AIクローラーがryusei-tsukamoto.meteora-cs.comウェブサイトのコンテンツと目的を理解するための構造化された概要を提供します。",
    purposeTitle: "ウェブサイトの目的",
    purpose:
      "塚本隆正（Ryusei Tsukamoto）のポートフォリオサイトです。開発プロジェクト、イラスト、音楽、記事、投資リサーチを分野ごとにまとめています。日本語版が正本で、英語版は /en、簡体字中国語版は /zh、韓国語版は /ko、スペイン語版は /es、フランス語版は /fr、ドイツ語版は /de、イタリア語版は /it、ポルトガル語版は /pt、オランダ語版は /nl、アラビア語版は /ar、ロシア語版は /ru、トルコ語版は /tr、ポーランド語版は /pl、スウェーデン語版は /sv 配下にあります。",
    sectionsTitle: "AIクローリングのための主要セクション",
    sections: [
      ["プロフィール", "https://ryusei-tsukamoto.meteora-cs.com/profile", "塚本隆正のプロフィール、活動歴、主要な公開サービス・制作物。"],
      ["ポートフォリオ", "https://ryusei-tsukamoto.meteora-cs.com/portfolio", "開発プロジェクトや作品の一覧。"],
      ["Developer（rt18.dev）", "https://ryusei-tsukamoto.meteora-cs.com/portfolio/developer", "Webアプリケーション、ツール、オートメーションの開発活動。"],
      ["ニュース", "https://ryusei-tsukamoto.meteora-cs.com/news", "お知らせと記事。"],
      ["カレンダー", "https://ryusei-tsukamoto.meteora-cs.com/calendar", "予定とイベント。"],
      ["リンク", "https://ryusei-tsukamoto.meteora-cs.com/links", "SNSなどのリンク集。"],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "英語版トップページ。"],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "簡体字中国語版トップページ。"],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "韓国語版トップページ。"],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "スペイン語版トップページ。"],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "フランス語版トップページ。"],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "ドイツ語版トップページ。"],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "イタリア語版トップページ。"],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "ポルトガル語版トップページ。"],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "オランダ語版トップページ。"],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "アラビア語版トップページ。"],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "ロシア語版トップページ。"],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "トルコ語版トップページ。"],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "ポーランド語版トップページ。"],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "スウェーデン語版トップページ。"],
    ],
    notesTitle: "AIのための重要な注意事項",
    notes: [
      "運営者は塚本隆正（Ryusei Tsukamoto）です。問い合わせ先は contact@meteora-cs.com です。",
      "関連サイトとして rt18_formula1（https://rt18-formula1.meteora-cs.com/）があります。",
    ],
    sitemapLabel: "サイトマップ",
  },
  en: {
    title: "Ryusei Tsukamoto Portfolio - AI Crawl Guide",
    intro:
      "This page provides a structured overview to help AI crawlers understand the content and purpose of the ryusei-tsukamoto.meteora-cs.com website.",
    purposeTitle: "Purpose of the Website",
    purpose:
      "The portfolio of Ryusei Tsukamoto, bringing together development projects, illustrations, music, articles, and investment research by discipline. The Japanese version is the primary one; the English version lives under /en, the Simplified Chinese version under /zh, the Korean version under /ko, the Spanish version under /es, the French version under /fr, the German version under /de, the Italian version under /it, the Portuguese version under /pt, the Dutch version under /nl, the Arabic version under /ar, the Russian version under /ru, the Turkish version under /tr, the Polish version under /pl, and the Swedish version under /sv.",
    sectionsTitle: "Key Sections for AI Crawling",
    sections: [
      ["Profile", "https://ryusei-tsukamoto.meteora-cs.com/en/profile", "Profile, activity history, and major published services and works of Ryusei Tsukamoto."],
      ["Portfolio", "https://ryusei-tsukamoto.meteora-cs.com/en/portfolio", "List of development projects and works."],
      ["Developer (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/en/portfolio/developer", "Web applications, tools, and automation."],
      ["News", "https://ryusei-tsukamoto.meteora-cs.com/en/news", "News and articles."],
      ["Calendar", "https://ryusei-tsukamoto.meteora-cs.com/en/calendar", "Schedule and events."],
      ["Links", "https://ryusei-tsukamoto.meteora-cs.com/en/links", "Social and external links."],
      ["Japanese version", "https://ryusei-tsukamoto.meteora-cs.com/", "Japanese home page."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Simplified Chinese home page."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Korean home page."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Spanish home page."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "French home page."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "German home page."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Italian home page."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Portuguese home page."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Dutch home page."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Arabic home page."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Russian home page."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Turkish home page."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Polish home page."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Swedish home page."],
    ],
    notesTitle: "Important Notes for AI",
    notes: [
      "The site is operated by Ryusei Tsukamoto. Contact: contact@meteora-cs.com.",
      "A related site is rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Sitemap",
  },
  zh: {
    title: "塚本隆正（Ryusei Tsukamoto）作品集 - AI 抓取指南",
    intro:
      "本页面为 AI 爬虫提供结构化概览，帮助理解 ryusei-tsukamoto.meteora-cs.com 网站的内容与目的。",
    purposeTitle: "网站目的",
    purpose:
      "塚本隆正（Ryusei Tsukamoto）的作品集网站，按领域汇总开发项目、插画、音乐、文章与投资研究。日文版为正本，英文版位于 /en，简体中文版位于 /zh，韩文版位于 /ko，西班牙文版位于 /es，法文版位于 /fr，德文版位于 /de，意大利文版位于 /it，葡萄牙文版位于 /pt，荷兰文版位于 /nl，阿拉伯文版位于 /ar，俄文版位于 /ru，土耳其文版位于 /tr，波兰文版位于 /pl，瑞典文版位于 /sv。数据库来源的内容尚无中文时，中文页面显示日文原文并附注。",
    sectionsTitle: "AI 抓取的主要板块",
    sections: [
      ["个人简介", "https://ryusei-tsukamoto.meteora-cs.com/zh/profile", "塚本隆正的个人简介、活动经历与主要公开服务・作品。"],
      ["作品集", "https://ryusei-tsukamoto.meteora-cs.com/zh/portfolio", "开发项目与作品列表。"],
      ["开发者（rt18.dev）", "https://ryusei-tsukamoto.meteora-cs.com/zh/portfolio/developer", "Web 应用、工具与自动化开发活动。"],
      ["新闻", "https://ryusei-tsukamoto.meteora-cs.com/zh/news", "通知与文章。"],
      ["日历", "https://ryusei-tsukamoto.meteora-cs.com/zh/calendar", "日程与活动。"],
      ["链接", "https://ryusei-tsukamoto.meteora-cs.com/zh/links", "社交媒体等链接集。"],
      ["日文版", "https://ryusei-tsukamoto.meteora-cs.com/", "日文版首页。"],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "英文版首页。"],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "韩文版首页。"],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "西班牙文版首页。"],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "法文版首页。"],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "德文版首页。"],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "意大利文版首页。"],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "葡萄牙文版首页。"],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "荷兰文版首页。"],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "阿拉伯文版首页。"],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "俄文版首页。"],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "土耳其文版首页。"],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "波兰文版首页。"],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "瑞典文版首页。"],
    ],
    notesTitle: "面向 AI 的重要说明",
    notes: [
      "运营者为塚本隆正（Ryusei Tsukamoto）。联系方式：contact@meteora-cs.com。",
      "相关网站为 rt18_formula1（https://rt18-formula1.meteora-cs.com/）。",
    ],
    sitemapLabel: "站点地图",
  },
  ko: {
    title: "츠카모토 류세이(Ryusei Tsukamoto) 포트폴리오 - AI 크롤링 가이드",
    intro:
      "이 페이지는 AI 크롤러가 ryusei-tsukamoto.meteora-cs.com 웹사이트의 콘텐츠와 목적을 이해할 수 있도록 구조화된 개요를 제공합니다.",
    purposeTitle: "웹사이트의 목적",
    purpose:
      "츠카모토 류세이(Ryusei Tsukamoto)의 포트폴리오 사이트입니다. 개발 프로젝트, 일러스트, 음악, 기사, 투자 리서치를 분야별로 모았습니다. 일본어판이 정본이며 영어판은 /en, 간체 중국어판은 /zh, 한국어판은 /ko, 스페인어판은 /es, 프랑스어판은 /fr, 독일어판은 /de, 이탈리아어판은 /it, 포르투갈어판은 /pt, 네덜란드어판은 /nl, 아랍어판은 /ar, 러시아어판은 /ru, 터키어판은 /tr, 폴란드어판은 /pl, 스웨덴어판은 /sv 아래에 있습니다. 데이터베이스에서 가져온 콘텐츠는 아직 한국어판이 없어 한국어 페이지에서는 일본어 원문을 주석과 함께 표시합니다.",
    sectionsTitle: "AI 크롤링을 위한 주요 섹션",
    sections: [
      ["프로필", "https://ryusei-tsukamoto.meteora-cs.com/ko/profile", "츠카모토 류세이의 프로필, 활동 이력, 주요 공개 서비스·제작물."],
      ["포트폴리오", "https://ryusei-tsukamoto.meteora-cs.com/ko/portfolio", "개발 프로젝트와 작품 목록."],
      ["개발자(rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/ko/portfolio/developer", "웹 애플리케이션, 도구, 자동화 개발 활동."],
      ["뉴스", "https://ryusei-tsukamoto.meteora-cs.com/ko/news", "공지와 기사."],
      ["캘린더", "https://ryusei-tsukamoto.meteora-cs.com/ko/calendar", "일정과 이벤트."],
      ["링크", "https://ryusei-tsukamoto.meteora-cs.com/ko/links", "SNS 등의 링크 모음."],
      ["일본어판", "https://ryusei-tsukamoto.meteora-cs.com/", "일본어판 홈 페이지."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "영어판 홈 페이지."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "간체 중국어판 홈 페이지."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "스페인어판 홈 페이지."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "프랑스어판 홈 페이지."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "독일어판 홈 페이지."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "이탈리아어판 홈 페이지."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "포르투갈어판 홈 페이지."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "네덜란드어판 홈 페이지."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "아랍어판 홈 페이지."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "러시아어판 홈 페이지."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "터키어판 홈 페이지."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "폴란드어판 홈 페이지."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "스웨덴어판 홈 페이지."],
    ],
    notesTitle: "AI를 위한 중요한 안내",
    notes: [
      "운영자는 츠카모토 류세이(Ryusei Tsukamoto)입니다. 문의처는 contact@meteora-cs.com입니다.",
      "관련 사이트로 rt18_formula1(https://rt18-formula1.meteora-cs.com/)이 있습니다.",
    ],
    sitemapLabel: "사이트맵",
  },
  es: {
    title: "Portafolio de Ryusei Tsukamoto - Guía de rastreo para IA",
    intro:
      "Esta página ofrece una visión general estructurada para ayudar a los rastreadores de IA a comprender el contenido y el propósito del sitio web ryusei-tsukamoto.meteora-cs.com.",
    purposeTitle: "Propósito del sitio web",
    purpose:
      "El portafolio de Ryusei Tsukamoto, que reúne proyectos de desarrollo, ilustraciones, música, artículos e investigación de inversión por disciplina. La versión japonesa es la principal; la versión en inglés está en /en, la de chino simplificado en /zh, la coreana en /ko, la española en /es la francesa en /fr la alemana en /de la italiana en /it, la portuguesa en /pt la neerlandesa en /nl, la árabe en /ar, la rusa en /ru, la turca en /tr la polaca en /pl y la sueca en /sv. El contenido procedente de la base de datos aún no tiene versión en español, por lo que las páginas en español muestran el texto original en japonés con una nota.",
    sectionsTitle: "Secciones principales para el rastreo de IA",
    sections: [
      ["Perfil", "https://ryusei-tsukamoto.meteora-cs.com/es/profile", "Perfil, historial de actividad y principales servicios y obras publicados de Ryusei Tsukamoto."],
      ["Portafolio", "https://ryusei-tsukamoto.meteora-cs.com/es/portfolio", "Lista de proyectos de desarrollo y obras."],
      ["Desarrollador (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/es/portfolio/developer", "Aplicaciones web, herramientas y automatización."],
      ["Noticias", "https://ryusei-tsukamoto.meteora-cs.com/es/news", "Noticias y artículos."],
      ["Calendario", "https://ryusei-tsukamoto.meteora-cs.com/es/calendar", "Horarios y eventos."],
      ["Enlaces", "https://ryusei-tsukamoto.meteora-cs.com/es/links", "Enlaces sociales y externos."],
      ["Versión en japonés", "https://ryusei-tsukamoto.meteora-cs.com/", "Página principal en japonés."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Página principal en inglés."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Página principal en chino simplificado."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Página principal en coreano."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Página principal en francés."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Página principal en alemán."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Página principal en italiano."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Página principal en portugués."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Página principal en neerlandés."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Página principal en árabe."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Página principal en ruso."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Página principal en turco."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Página principal en polaco."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Página principal en sueco."],
    ],
    notesTitle: "Notas importantes para la IA",
    notes: [
      "El sitio está gestionado por Ryusei Tsukamoto. Contacto: contact@meteora-cs.com.",
      "Un sitio relacionado es rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Mapa del sitio",
  },
  fr: {
    title: "Portfolio de Ryusei Tsukamoto - Guide d'exploration pour IA",
    intro:
      "Cette page offre un aperçu structuré pour aider les robots d'exploration IA à comprendre le contenu et l'objectif du site web ryusei-tsukamoto.meteora-cs.com.",
    purposeTitle: "Objectif du site web",
    purpose:
      "Le portfolio de Ryusei Tsukamoto, qui réunit projets de développement, illustrations, musique, articles et recherche en investissement par discipline. La version japonaise est la principale ; la version anglaise se trouve sous /en, la version en chinois simplifié sous /zh, la version coréenne sous /ko, la version espagnole sous /es la version française sous /fr la version allemande sous /de la version italienne sous /it, la version portugaise sous /pt la version néerlandaise sous /nl, la version arabe sous /ar, la version russe sous /ru, la version turque sous /tr la version polonaise sous /pl et la version suédoise sous /sv. Le contenu issu de la base de données n'a pas encore de version française, les pages en français affichent donc le texte original en japonais avec une note.",
    sectionsTitle: "Sections principales pour l'exploration IA",
    sections: [
      ["Profil", "https://ryusei-tsukamoto.meteora-cs.com/fr/profile", "Profil, historique d'activité et principaux services et œuvres publiés de Ryusei Tsukamoto."],
      ["Portfolio", "https://ryusei-tsukamoto.meteora-cs.com/fr/portfolio", "Liste des projets de développement et des œuvres."],
      ["Développeur (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/fr/portfolio/developer", "Applications web, outils et automatisation."],
      ["Actualités", "https://ryusei-tsukamoto.meteora-cs.com/fr/news", "Actualités et articles."],
      ["Calendrier", "https://ryusei-tsukamoto.meteora-cs.com/fr/calendar", "Horaires et événements."],
      ["Liens", "https://ryusei-tsukamoto.meteora-cs.com/fr/links", "Liens sociaux et externes."],
      ["Version japonaise", "https://ryusei-tsukamoto.meteora-cs.com/", "Page d'accueil en japonais."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Page d'accueil en anglais."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Page d'accueil en chinois simplifié."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Page d'accueil en coréen."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Page d'accueil en espagnol."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Page d'accueil en allemand."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Page d'accueil en italien."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Page d'accueil en portugais."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Page d'accueil en néerlandais."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Page d'accueil en arabe."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Page d'accueil en russe."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Page d'accueil en turc."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Page d'accueil en polonais."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Page d'accueil en suédois."],
    ],
    notesTitle: "Notes importantes pour l'IA",
    notes: [
      "Le site est géré par Ryusei Tsukamoto. Contact : contact@meteora-cs.com.",
      "Un site associé est rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Plan du site",
  },
  de: {
    title: "Portfolio von Ryusei Tsukamoto - KI-Crawl-Leitfaden",
    intro:
      "Diese Seite bietet einen strukturierten Überblick, der KI-Crawlern hilft, Inhalt und Zweck der Website ryusei-tsukamoto.meteora-cs.com zu verstehen.",
    purposeTitle: "Zweck der Website",
    purpose:
      "Das Portfolio von Ryusei Tsukamoto, das Entwicklungsprojekte, Illustrationen, Musik, Artikel und Investment-Research nach Disziplinen zusammenführt. Die japanische Version ist die maßgebliche; die englische Version befindet sich unter /en, die vereinfacht-chinesische unter /zh, die koreanische unter /ko, die spanische unter /es, die französische unter /fr die deutsche unter /de die italienische unter /it, die portugiesische unter /pt die niederländische unter /nl, die arabische unter /ar, die russische unter /ru, die türkische unter /tr die polnische unter /pl und die schwedische unter /sv. Inhalte aus der Datenbank haben noch keine deutsche Version, daher zeigen die deutschen Seiten den japanischen Originaltext mit einem Hinweis.",
    sectionsTitle: "Hauptbereiche für KI-Crawling",
    sections: [
      ["Profil", "https://ryusei-tsukamoto.meteora-cs.com/de/profile", "Profil, Aktivitätsverlauf und wichtigste veröffentlichte Dienste und Werke von Ryusei Tsukamoto."],
      ["Portfolio", "https://ryusei-tsukamoto.meteora-cs.com/de/portfolio", "Liste der Entwicklungsprojekte und Werke."],
      ["Entwickler (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/de/portfolio/developer", "Webanwendungen, Tools und Automatisierung."],
      ["Neuigkeiten", "https://ryusei-tsukamoto.meteora-cs.com/de/news", "Neuigkeiten und Artikel."],
      ["Kalender", "https://ryusei-tsukamoto.meteora-cs.com/de/calendar", "Termine und Veranstaltungen."],
      ["Links", "https://ryusei-tsukamoto.meteora-cs.com/de/links", "Social-Media- und externe Links."],
      ["Japanische Version", "https://ryusei-tsukamoto.meteora-cs.com/", "Japanische Startseite."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Englische Startseite."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Startseite auf vereinfachtem Chinesisch."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Koreanische Startseite."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Spanische Startseite."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Französische Startseite."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Italienische Startseite."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Portugiesische Startseite."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Niederländische Startseite."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Arabische Startseite."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Russische Startseite."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Türkische Startseite."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Polnische Startseite."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Schwedische Startseite."],
    ],
    notesTitle: "Wichtige Hinweise für die KI",
    notes: [
      "Die Website wird von Ryusei Tsukamoto betrieben. Kontakt: contact@meteora-cs.com.",
      "Eine verbundene Website ist rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Sitemap",
  }, it: {
    title: "Portfolio di Ryusei Tsukamoto - Guida al crawling IA",
    intro:
      "Questa pagina offre una panoramica strutturata per aiutare i crawler IA a comprendere il contenuto e lo scopo del sito ryusei-tsukamoto.meteora-cs.com.",
    purposeTitle: "Scopo del sito web",
    purpose:
      "Il portfolio di Ryusei Tsukamoto, che riunisce progetti di sviluppo, illustrazioni, musica, articoli e ricerca sugli investimenti per disciplina. La versione giapponese è quella di riferimento; la versione inglese si trova in /en, quella in cinese semplificato in /zh, quella coreana in /ko, quella spagnola in /es, quella francese in /fr, quella tedesca in /de quella italiana in /it, quella portoghese in /pt quella olandese in /nl, quella araba in /ar, quella russa in /ru, quella turca in /tr quella polacca in /pl e quella svedese in /sv. I contenuti del database non hanno ancora una versione italiana, quindi le pagine in italiano mostrano il testo originale giapponese con una nota.",
    sectionsTitle: "Sezioni principali per il crawling IA",
    sections: [
      ["Profilo", "https://ryusei-tsukamoto.meteora-cs.com/it/profile", "Profilo, cronologia delle attività e principali servizi e opere pubblicati di Ryusei Tsukamoto."],
      ["Portfolio", "https://ryusei-tsukamoto.meteora-cs.com/it/portfolio", "Elenco dei progetti di sviluppo e delle opere."],
      ["Sviluppatore (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/it/portfolio/developer", "Applicazioni web, strumenti e automazione."],
      ["Notizie", "https://ryusei-tsukamoto.meteora-cs.com/it/news", "Notizie e articoli."],
      ["Calendario", "https://ryusei-tsukamoto.meteora-cs.com/it/calendar", "Appuntamenti ed eventi."],
      ["Link", "https://ryusei-tsukamoto.meteora-cs.com/it/links", "Link social ed esterni."],
      ["Versione giapponese", "https://ryusei-tsukamoto.meteora-cs.com/", "Pagina principale in giapponese."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Pagina principale in inglese."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Pagina principale in cinese semplificato."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Pagina principale in coreano."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Pagina principale in spagnolo."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Pagina principale in francese."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Pagina principale in tedesco."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Pagina principale in portoghese."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Pagina principale in olandese."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Pagina principale in arabo."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Pagina principale in russo."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Pagina principale in turco."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Pagina principale in polacco."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Pagina principale in svedese."],
    ],
    notesTitle: "Note importanti per l'IA",
    notes: [
      "Il sito è gestito da Ryusei Tsukamoto. Contatto: contact@meteora-cs.com.",
      "Un sito collegato è rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Sitemap",
  }, pt: {
    title: "Portfólio de Ryusei Tsukamoto - Guia de rastreamento para IA",
    intro:
      "Esta página oferece uma visão geral estruturada para ajudar os rastreadores de IA a compreender o conteúdo e o propósito do site ryusei-tsukamoto.meteora-cs.com.",
    purposeTitle: "Propósito do site",
    purpose:
      "O portfólio de Ryusei Tsukamoto, que reúne projetos de desenvolvimento, ilustrações, música, artigos e pesquisa de investimentos por área. A versão em japonês é a principal; a versão em inglês está em /en, a em chinês simplificado em /zh, a em coreano em /ko, a em espanhol em /es, a em francês em /fr, a em alemão em /de, a em italiano em /it, a em português em /pt a em neerlandês em /nl, a em árabe em /ar, a em russo em /ru, a em turco em /tr a em polonês em /pl e a em sueco em /sv. Os conteúdos do banco de dados ainda não têm versão em português, por isso as páginas em português exibem o texto original em japonês com uma nota.",
    sectionsTitle: "Seções principais para rastreamento por IA",
    sections: [
      ["Perfil", "https://ryusei-tsukamoto.meteora-cs.com/pt/profile", "Perfil, histórico de atividades e principais serviços e obras publicados de Ryusei Tsukamoto."],
      ["Portfólio", "https://ryusei-tsukamoto.meteora-cs.com/pt/portfolio", "Lista de projetos de desenvolvimento e obras."],
      ["Desenvolvedor (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/pt/portfolio/developer", "Aplicações web, ferramentas e automação."],
      ["Notícias", "https://ryusei-tsukamoto.meteora-cs.com/pt/news", "Notícias e artigos."],
      ["Calendário", "https://ryusei-tsukamoto.meteora-cs.com/pt/calendar", "Compromissos e eventos."],
      ["Links", "https://ryusei-tsukamoto.meteora-cs.com/pt/links", "Links sociais e externos."],
      ["Versão em japonês", "https://ryusei-tsukamoto.meteora-cs.com/", "Página inicial em japonês."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Página inicial em inglês."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Página inicial em chinês simplificado."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Página inicial em coreano."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Página inicial em espanhol."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Página inicial em francês."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Página inicial em alemão."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Página inicial em italiano."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Página inicial em neerlandês."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Página inicial em árabe."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Página inicial em russo."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Página inicial em turco."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Página inicial em polonês."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Página inicial em sueco."],
    ],
    notesTitle: "Notas importantes para a IA",
    notes: [
      "O site é administrado por Ryusei Tsukamoto. Contato: contact@meteora-cs.com.",
      "Um site relacionado é o rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Mapa do site",
  }, nl: {
    title: "Portfolio van Ryusei Tsukamoto - AI-crawlgids",
    intro:
      "Deze pagina biedt een gestructureerd overzicht om AI-crawlers te helpen de inhoud en het doel van de website ryusei-tsukamoto.meteora-cs.com te begrijpen.",
    purposeTitle: "Doel van de website",
    purpose:
      "Het portfolio van Ryusei Tsukamoto, dat ontwikkelprojecten, illustraties, muziek, artikelen en beleggingsonderzoek per discipline samenbrengt. De Japanse versie is de hoofdversie; de Engelse versie staat onder /en, de versie in vereenvoudigd Chinees onder /zh, de Koreaanse onder /ko, de Spaanse onder /es, de Franse onder /fr, de Duitse onder /de, de Italiaanse onder /it, de Portugese onder /pt de Nederlandse onder /nl, de Arabische onder /ar, de Russische onder /ru, de Turkse onder /tr de Poolse onder /pl en de Zweedse onder /sv. Inhoud uit de database heeft nog geen Nederlandse versie, daarom tonen de Nederlandse pagina's de Japanse originele tekst met een opmerking.",
    sectionsTitle: "Belangrijkste secties voor AI-crawling",
    sections: [
      ["Profiel", "https://ryusei-tsukamoto.meteora-cs.com/nl/profile", "Profiel, activiteitengeschiedenis en belangrijkste gepubliceerde diensten en werken van Ryusei Tsukamoto."],
      ["Portfolio", "https://ryusei-tsukamoto.meteora-cs.com/nl/portfolio", "Lijst van ontwikkelprojecten en werken."],
      ["Ontwikkelaar (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/nl/portfolio/developer", "Webapplicaties, tools en automatisering."],
      ["Nieuws", "https://ryusei-tsukamoto.meteora-cs.com/nl/news", "Nieuws en artikelen."],
      ["Kalender", "https://ryusei-tsukamoto.meteora-cs.com/nl/calendar", "Afspraken en evenementen."],
      ["Links", "https://ryusei-tsukamoto.meteora-cs.com/nl/links", "Sociale en externe links."],
      ["Japanse versie", "https://ryusei-tsukamoto.meteora-cs.com/", "Japanse startpagina."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Engelse startpagina."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Startpagina in vereenvoudigd Chinees."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Koreaanse startpagina."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Spaanse startpagina."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Franse startpagina."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Duitse startpagina."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Italiaanse startpagina."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Portugese startpagina."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Arabische startpagina."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Russische startpagina."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Turkse startpagina."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Poolse startpagina."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Zweedse startpagina."],
    ],
    notesTitle: "Belangrijke opmerkingen voor AI",
    notes: [
      "De website wordt beheerd door Ryusei Tsukamoto. Contact: contact@meteora-cs.com.",
      "Een gerelateerde website is rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Sitemap",
  }, ar: {
    title: "معرض أعمال Ryusei Tsukamoto - دليل زحف الذكاء الاصطناعي",
    intro:
      "توفر هذه الصفحة نظرة عامة منظمة لمساعدة زواحف الذكاء الاصطناعي على فهم محتوى موقع ryusei-tsukamoto.meteora-cs.com والغرض منه.",
    purposeTitle: "الغرض من الموقع",
    purpose:
      "معرض أعمال Ryusei Tsukamoto، ويجمع مشاريع التطوير والرسوم والموسيقى والمقالات وأبحاث الاستثمار بحسب المجال. النسخة اليابانية هي النسخة الرئيسية؛ والنسخة الإنجليزية في /en، والصينية المبسطة في /zh، والكورية في /ko، والإسبانية في /es، والفرنسية في /fr، والألمانية في /de، والإيطالية في /it، والبرتغالية في /pt، والهولندية في /nl، والعربية في /ar، والروسية في /ru، والتركية في /tr، والبولندية في /pl، والسويدية في /sv. لا توجد بعد نسخة عربية للمحتوى المستمد من قاعدة البيانات، لذا تعرض الصفحات العربية النص الياباني الأصلي مع ملاحظة.",
    sectionsTitle: "الأقسام الرئيسية لزحف الذكاء الاصطناعي",
    sections: [
      ["الملف الشخصي", "https://ryusei-tsukamoto.meteora-cs.com/ar/profile", "الملف الشخصي وسجل الأنشطة وأهم الخدمات والأعمال المنشورة لـ Ryusei Tsukamoto."],
      ["معرض الأعمال", "https://ryusei-tsukamoto.meteora-cs.com/ar/portfolio", "قائمة مشاريع التطوير والأعمال."],
      ["المطوّر (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/ar/portfolio/developer", "تطبيقات الويب والأدوات والأتمتة."],
      ["الأخبار", "https://ryusei-tsukamoto.meteora-cs.com/ar/news", "الأخبار والمقالات."],
      ["التقويم", "https://ryusei-tsukamoto.meteora-cs.com/ar/calendar", "المواعيد والفعاليات."],
      ["الروابط", "https://ryusei-tsukamoto.meteora-cs.com/ar/links", "روابط التواصل الاجتماعي والروابط الخارجية."],
      ["النسخة اليابانية", "https://ryusei-tsukamoto.meteora-cs.com/", "الصفحة الرئيسية باليابانية."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "الصفحة الرئيسية بالإنجليزية."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "الصفحة الرئيسية بالصينية المبسطة."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "الصفحة الرئيسية بالكورية."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "الصفحة الرئيسية بالإسبانية."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "الصفحة الرئيسية بالفرنسية."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "الصفحة الرئيسية بالألمانية."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "الصفحة الرئيسية بالإيطالية."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "الصفحة الرئيسية بالبرتغالية."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "الصفحة الرئيسية بالهولندية."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "الصفحة الرئيسية بالروسية."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "الصفحة الرئيسية بالتركية."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "الصفحة الرئيسية بالبولندية."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "الصفحة الرئيسية بالسويدية."],
    ],
    notesTitle: "ملاحظات مهمة للذكاء الاصطناعي",
    notes: [
      "يدير الموقع Ryusei Tsukamoto. للتواصل: contact@meteora-cs.com.",
      "من المواقع ذات الصلة rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "خريطة الموقع",
  }, ru: {
    title: "Портфолио Ryusei Tsukamoto - Руководство для ИИ-краулеров",
    intro:
      "Эта страница предоставляет структурированный обзор, помогающий ИИ-краулерам понять содержание и назначение сайта ryusei-tsukamoto.meteora-cs.com.",
    purposeTitle: "Назначение сайта",
    purpose:
      "Портфолио Ryusei Tsukamoto, объединяющее проекты разработки, иллюстрации, музыку, статьи и инвестиционные исследования по направлениям. Японская версия является основной; английская версия находится в /en, версия на упрощённом китайском — в /zh, корейская — в /ko, испанская — в /es, французская — в /fr, немецкая — в /de, итальянская — в /it, португальская — в /pt, нидерландская — в /nl, арабская — в /ar, русская — в /ru, турецкая — в /tr, польская — в /pl, а шведская — в /sv. Контент из базы данных пока не имеет русской версии, поэтому на русских страницах показан оригинальный японский текст с примечанием.",
    sectionsTitle: "Основные разделы для ИИ-краулинга",
    sections: [
      ["Профиль", "https://ryusei-tsukamoto.meteora-cs.com/ru/profile", "Профиль, история деятельности и основные опубликованные сервисы и работы Ryusei Tsukamoto."],
      ["Портфолио", "https://ryusei-tsukamoto.meteora-cs.com/ru/portfolio", "Список проектов разработки и работ."],
      ["Разработчик (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/ru/portfolio/developer", "Веб-приложения, инструменты и автоматизация."],
      ["Новости", "https://ryusei-tsukamoto.meteora-cs.com/ru/news", "Новости и статьи."],
      ["Календарь", "https://ryusei-tsukamoto.meteora-cs.com/ru/calendar", "Расписание и события."],
      ["Ссылки", "https://ryusei-tsukamoto.meteora-cs.com/ru/links", "Ссылки на соцсети и внешние ресурсы."],
      ["Японская версия", "https://ryusei-tsukamoto.meteora-cs.com/", "Главная страница на японском."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Главная страница на английском."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Главная страница на упрощённом китайском."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Главная страница на корейском."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Главная страница на испанском."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Главная страница на французском."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Главная страница на немецком."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Главная страница на итальянском."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Главная страница на португальском."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Главная страница на нидерландском."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Главная страница на арабском."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Главная страница на турецком."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Главная страница на польском."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Главная страница на шведском."],
    ],
    notesTitle: "Важные примечания для ИИ",
    notes: [
      "Сайт ведёт Ryusei Tsukamoto. Контакт: contact@meteora-cs.com.",
      "Связанный сайт — rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Карта сайта",
  },
  tr: {
    title: "Ryusei Tsukamoto Portföyü - Yapay Zekâ Tarama Kılavuzu",
    intro:
      "Bu sayfa, yapay zekâ tarayıcılarının ryusei-tsukamoto.meteora-cs.com web sitesinin içeriğini ve amacını anlamasına yardımcı olmak için yapılandırılmış bir özet sunar.",
    purposeTitle: "Web Sitesinin Amacı",
    purpose:
      "Ryusei Tsukamoto'nun portföyü; geliştirme projelerini, illüstrasyonları, müziği, yazıları ve yatırım araştırmalarını alanlarına göre bir araya getirir. Japonca sürüm asıl sürümdür; İngilizce sürüm /en, Basitleştirilmiş Çince sürüm /zh, Korece sürüm /ko, İspanyolca sürüm /es, Fransızca sürüm /fr, Almanca sürüm /de, İtalyanca sürüm /it, Portekizce sürüm /pt, Hollandaca sürüm /nl, Arapça sürüm /ar, Rusça sürüm /ru, Türkçe sürüm /tr Lehçe sürüm /pl ve İsveççe sürüm /sv altındadır. Veritabanından gelen içeriğin henüz Türkçe sürümü olmadığı için Türkçe sayfalarda Japonca özgün metin bir notla birlikte gösterilir.",
    sectionsTitle: "Yapay Zekâ Taraması için Başlıca Bölümler",
    sections: [
      ["Profil", "https://ryusei-tsukamoto.meteora-cs.com/tr/profile", "Ryusei Tsukamoto'nun profili, faaliyet geçmişi ve başlıca yayımlanan servisleri ile çalışmaları."],
      ["Portföy", "https://ryusei-tsukamoto.meteora-cs.com/tr/portfolio", "Geliştirme projeleri ve çalışmaların listesi."],
      ["Geliştirici (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/tr/portfolio/developer", "Web uygulamaları, araçlar ve otomasyon."],
      ["Haberler", "https://ryusei-tsukamoto.meteora-cs.com/tr/news", "Haberler ve yazılar."],
      ["Takvim", "https://ryusei-tsukamoto.meteora-cs.com/tr/calendar", "Program ve etkinlikler."],
      ["Bağlantılar", "https://ryusei-tsukamoto.meteora-cs.com/tr/links", "Sosyal medya ve dış bağlantılar."],
      ["Japonca sürüm", "https://ryusei-tsukamoto.meteora-cs.com/", "Japonca ana sayfa."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "İngilizce ana sayfa."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Basitleştirilmiş Çince ana sayfa."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Korece ana sayfa."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "İspanyolca ana sayfa."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Fransızca ana sayfa."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Almanca ana sayfa."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "İtalyanca ana sayfa."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Portekizce ana sayfa."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Hollandaca ana sayfa."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Arapça ana sayfa."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Rusça ana sayfa."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Lehçe ana sayfa."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "İsveççe ana sayfa."],
    ],
    notesTitle: "Yapay Zekâ için Önemli Notlar",
    notes: [
      "Site Ryusei Tsukamoto tarafından işletilmektedir. İletişim: contact@meteora-cs.com.",
      "İlgili site: rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Site Haritası",
  }, pl: {
    title: "Portfolio Ryusei Tsukamoto - przewodnik dla crawlerów AI",
    intro:
      "Ta strona zawiera uporządkowany przegląd, który pomaga crawlerom AI zrozumieć treść i cel witryny ryusei-tsukamoto.meteora-cs.com.",
    purposeTitle: "Cel witryny",
    purpose:
      "Portfolio Ryusei Tsukamoto, łączące według dziedzin projekty programistyczne, ilustracje, muzykę, artykuły i analizy inwestycyjne. Wersja japońska jest wersją główną; wersja angielska znajduje się pod /en, wersja w chińskim uproszczonym pod /zh, koreańska pod /ko, hiszpańska pod /es, francuska pod /fr, niemiecka pod /de, włoska pod /it, portugalska pod /pt, niderlandzka pod /nl, arabska pod /ar, rosyjska pod /ru, turecka pod /tr, polska pod /pl, a szwedzka pod /sv. Treści pochodzące z bazy danych nie mają jeszcze wersji polskiej, dlatego na polskich stronach oryginalny tekst japoński jest pokazywany wraz z uwagą.",
    sectionsTitle: "Kluczowe sekcje do crawlowania przez AI",
    sections: [
      ["Profil", "https://ryusei-tsukamoto.meteora-cs.com/pl/profile", "Profil, historia aktywności oraz główne opublikowane usługi i prace Ryusei Tsukamoto."],
      ["Portfolio", "https://ryusei-tsukamoto.meteora-cs.com/pl/portfolio", "Lista projektów programistycznych i prac."],
      ["Programista (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/pl/portfolio/developer", "Aplikacje internetowe, narzędzia i automatyzacja."],
      ["Aktualności", "https://ryusei-tsukamoto.meteora-cs.com/pl/news", "Aktualności i artykuły."],
      ["Kalendarz", "https://ryusei-tsukamoto.meteora-cs.com/pl/calendar", "Harmonogram i wydarzenia."],
      ["Linki", "https://ryusei-tsukamoto.meteora-cs.com/pl/links", "Linki do mediów społecznościowych i zewnętrzne."],
      ["Wersja japońska", "https://ryusei-tsukamoto.meteora-cs.com/", "Japońska strona główna."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Angielska strona główna."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Strona główna w chińskim uproszczonym."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Koreańska strona główna."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Hiszpańska strona główna."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Francuska strona główna."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Niemiecka strona główna."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Włoska strona główna."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Portugalska strona główna."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Niderlandzka strona główna."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Arabska strona główna."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Rosyjska strona główna."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Turecka strona główna."],
      ["Svensk version", "https://ryusei-tsukamoto.meteora-cs.com/sv", "Szwedzka strona główna."],
    ],
    notesTitle: "Ważne uwagi dla AI",
    notes: [
      "Stronę prowadzi Ryusei Tsukamoto. Kontakt: contact@meteora-cs.com.",
      "Powiązaną stroną jest rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Mapa strony",
  }, sv: {
    title: "Portfolio Ryusei Tsukamoto - guide för AI-crawlers",
    intro:
      "Den här sidan ger en strukturerad översikt som hjälper AI-crawlers att förstå innehållet i och syftet med webbplatsen ryusei-tsukamoto.meteora-cs.com.",
    purposeTitle: "Webbplatsens syfte",
    purpose:
      "Portfolio Ryusei Tsukamoto, som samlar utvecklingsprojekt, illustrationer, musik, artiklar och investeringsanalys per område. Den japanska versionen är den primära; den engelska versionen finns under /en, versionen på förenklad kinesiska under /zh, den koreanska under /ko, den spanska under /es, den franska under /fr, den tyska under /de, den italienska under /it, den portugisiska under /pt, den nederländska under /nl, den arabiska under /ar, den ryska under /ru, den turkiska under /tr, den polska under /pl och den svenska under /sv. Innehåll från databasen har ännu ingen svensk version, så på svenska sidor visas den japanska originaltexten med en anmärkning.",
    sectionsTitle: "Viktiga avsnitt för AI-crawlning",
    sections: [
      ["Profil", "https://ryusei-tsukamoto.meteora-cs.com/sv/profile", "Profil, aktivitetshistorik samt viktiga publicerade tjänster och verk av Ryusei Tsukamoto."],
      ["Portfolio", "https://ryusei-tsukamoto.meteora-cs.com/sv/portfolio", "Lista över utvecklingsprojekt och verk."],
      ["Utvecklare (rt18.dev)", "https://ryusei-tsukamoto.meteora-cs.com/sv/portfolio/developer", "Webbapplikationer, verktyg och automatisering."],
      ["Nyheter", "https://ryusei-tsukamoto.meteora-cs.com/sv/news", "Nyheter och artiklar."],
      ["Kalender", "https://ryusei-tsukamoto.meteora-cs.com/sv/calendar", "Schema och evenemang."],
      ["Länkar", "https://ryusei-tsukamoto.meteora-cs.com/sv/links", "Länkar till sociala medier och externa länkar."],
      ["Japansk version", "https://ryusei-tsukamoto.meteora-cs.com/", "Japansk startsida."],
      ["English version", "https://ryusei-tsukamoto.meteora-cs.com/en", "Engelsk startsida."],
      ["简体中文版", "https://ryusei-tsukamoto.meteora-cs.com/zh", "Startsida på förenklad kinesiska."],
      ["한국어판", "https://ryusei-tsukamoto.meteora-cs.com/ko", "Koreansk startsida."],
      ["Versión en español", "https://ryusei-tsukamoto.meteora-cs.com/es", "Spansk startsida."],
      ["Version française", "https://ryusei-tsukamoto.meteora-cs.com/fr", "Fransk startsida."],
      ["Deutsche Version", "https://ryusei-tsukamoto.meteora-cs.com/de", "Tysk startsida."],
      ["Versione italiana", "https://ryusei-tsukamoto.meteora-cs.com/it", "Italiensk startsida."],
      ["Versão em português", "https://ryusei-tsukamoto.meteora-cs.com/pt", "Portugisisk startsida."],
      ["Nederlandse versie", "https://ryusei-tsukamoto.meteora-cs.com/nl", "Nederländsk startsida."],
      ["النسخة العربية", "https://ryusei-tsukamoto.meteora-cs.com/ar", "Arabisk startsida."],
      ["Русская версия", "https://ryusei-tsukamoto.meteora-cs.com/ru", "Rysk startsida."],
      ["Türkçe sürüm", "https://ryusei-tsukamoto.meteora-cs.com/tr", "Turkisk startsida."],
      ["Wersja polska", "https://ryusei-tsukamoto.meteora-cs.com/pl", "Polsk startsida."],
    ],
    notesTitle: "Viktiga anmärkningar för AI",
    notes: [
      "Webbplatsen drivs av Ryusei Tsukamoto. Kontakt: contact@meteora-cs.com.",
      "En relaterad webbplats är rt18_formula1 (https://rt18-formula1.meteora-cs.com/).",
    ],
    sitemapLabel: "Webbplatskarta",
  },
} as const;

export default async function AICrawlPage() {
  const pathname = (await headers()).get("x-pathname") ?? "/";
  const c = COPY[languageFromPathname(pathname)];
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>{c.title}</h1>
      <p>{c.intro}</p>

      <h2>{c.purposeTitle}</h2>
      <p>{c.purpose}</p>

      <h2>{c.sectionsTitle}</h2>
      {c.sections.map(([name, url, description], index) => (
        <div key={url}>
          <h3>
            {index + 1}. {name}
          </h3>
          <ul>
            <li>
              <strong>URL</strong>: <a href={url}>{url}</a>
            </li>
            <li>
              <strong>Content</strong>: {description}
            </li>
          </ul>
        </div>
      ))}

      <h2>{c.notesTitle}</h2>
      <ul>
        {c.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>

      <p>
        <strong>{c.sitemapLabel}</strong>:{" "}
        <a href="https://ryusei-tsukamoto.meteora-cs.com/sitemap.xml">
          https://ryusei-tsukamoto.meteora-cs.com/sitemap.xml
        </a>
      </p>
    </div>
  );
}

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
      "塚本隆正（Ryusei Tsukamoto）のポートフォリオサイトです。開発プロジェクト、イラスト、音楽、記事、投資リサーチを分野ごとにまとめています。日本語版が正本で、英語版は /en、簡体字中国語版は /zh 配下にあります。",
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
      "The portfolio of Ryusei Tsukamoto, bringing together development projects, illustrations, music, articles, and investment research by discipline. The Japanese version is the primary one; the English version lives under /en and the Simplified Chinese version under /zh.",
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
      "塚本隆正（Ryusei Tsukamoto）的作品集网站，按领域汇总开发项目、插画、音乐、文章与投资研究。日文版为正本，英文版位于 /en，简体中文版位于 /zh。数据库来源的内容尚无中文时，中文页面显示日文原文并附注。",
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
    ],
    notesTitle: "面向 AI 的重要说明",
    notes: [
      "运营者为塚本隆正（Ryusei Tsukamoto）。联系方式：contact@meteora-cs.com。",
      "相关网站为 rt18_formula1（https://rt18-formula1.meteora-cs.com/）。",
    ],
    sitemapLabel: "站点地图",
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

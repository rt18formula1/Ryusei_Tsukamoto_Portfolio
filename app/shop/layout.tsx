import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "ショップ｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "デジタルコンテンツ、グッズ、イラストリクエストを受け付ける公式ショップです。",
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
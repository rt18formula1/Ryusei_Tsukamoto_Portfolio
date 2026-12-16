import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "숍 | 츠카모토 류세이 포트폴리오",
  description:
    "디지털 콘텐츠, 굿즈와 일러스트 커미션의 공식 숍입니다.",
};

export default function KoreanShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white">{children}</main>
      <SiteFooter />
    </>
  );
}

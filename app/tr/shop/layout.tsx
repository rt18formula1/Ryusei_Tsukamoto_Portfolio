import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Mağaza | Ryusei Tsukamoto Portföyü",
  description:
    "Dijital içerik, ürünler ve illüstrasyon siparişleri için resmi mağaza.",
};

export default function TurkishShopLayout({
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

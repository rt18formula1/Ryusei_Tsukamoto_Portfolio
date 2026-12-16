import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Shop | Portfolio di Ryusei Tsukamoto",
  description:
    "Shop ufficiale per contenuti digitali, prodotti e commissioni di illustrazione.",
};

export default function ItalianShopLayout({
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

import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Butik | Portfolio Ryusei Tsukamoto",
  description:
    "Officiell butik med digitalt innehåll, produkter och illustrationsbeställningar.",
};

export default function SwedishShopLayout({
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

import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Sklep | Portfolio Ryusei Tsukamoto",
  description:
    "Oficjalny sklep z treściami cyfrowymi, produktami i zamówieniami ilustracji.",
};

export default function PolishShopLayout({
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

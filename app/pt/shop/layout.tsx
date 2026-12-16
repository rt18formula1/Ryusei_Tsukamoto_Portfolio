import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Loja | Portfólio de Ryusei Tsukamoto",
  description:
    "Loja oficial de conteúdos digitais, produtos e encomendas de ilustração.",
};

export default function PortugueseShopLayout({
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

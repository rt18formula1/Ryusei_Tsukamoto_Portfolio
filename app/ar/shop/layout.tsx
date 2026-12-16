import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "المتجر | معرض أعمال Ryusei Tsukamoto",
  description:
    "المتجر الرسمي للمحتوى الرقمي والمنتجات وطلبات الرسم.",
};

export default function ArabicShopLayout({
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

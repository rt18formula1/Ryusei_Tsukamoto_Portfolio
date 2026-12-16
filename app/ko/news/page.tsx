import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "ko",
  title: "뉴스 | 츠카모토 류세이 포트폴리오",
  description: "츠카모토 류세이의 활동에 관한 뉴스와 기사.",
});

export { default } from "@/app/news/page";

import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "ko",
  title: "개발자 | 츠카모토 류세이 포트폴리오",
  description: "rt18.dev 명의의 웹 개발: 웹 애플리케이션, 도구와 자동화.",
});

export { default } from "@/app/portfolio/developer/page";

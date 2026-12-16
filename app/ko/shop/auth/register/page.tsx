import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "ko",
  title: "등록 | 숍 | 츠카모토 류세이 포트폴리오",
  description: "숍 계정 만들기.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";

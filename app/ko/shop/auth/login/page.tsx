import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "ko",
  title: "로그인 | 숍 | 츠카모토 류세이 포트폴리오",
  description: "숍에 로그인.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

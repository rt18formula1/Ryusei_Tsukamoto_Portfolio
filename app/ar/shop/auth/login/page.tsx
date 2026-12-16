import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "ar",
  title: "تسجيل الدخول | المتجر | معرض أعمال Ryusei Tsukamoto",
  description: "سجّل الدخول إلى المتجر.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";

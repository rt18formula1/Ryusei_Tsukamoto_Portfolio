import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "ar",
  title: "التسجيل | المتجر | معرض أعمال Ryusei Tsukamoto",
  description: "أنشئ حسابًا في المتجر.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";

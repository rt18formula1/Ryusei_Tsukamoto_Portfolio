import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ar",
  title: "التقويم | معرض أعمال Ryusei Tsukamoto",
  description: "تقويم مواعيد وفعاليات Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";

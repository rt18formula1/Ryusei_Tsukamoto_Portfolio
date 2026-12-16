import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";

export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "zh",
  title: "开发者 | 塚本隆正作品集",
  description: "以 rt18.dev 名义进行的 Web 开发：Web 应用、工具与自动化。",
});

export { default } from "@/app/portfolio/developer/page";

import { redirect } from "next/navigation";

/** Legacy Developer list → Activity rt18.dev (Chinese) */
export default function ChineseLegacyDeveloperPage() {
  redirect("/zh/portfolio/developer/rt18.dev");
}

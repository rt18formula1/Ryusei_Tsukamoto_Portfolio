import { redirect } from "next/navigation";

/** Legacy Developer list → Activity rt18.dev (Swedish) */
export default function SwedishLegacyDeveloperPage() {
  redirect("/sv/portfolio/developer/rt18.dev");
}

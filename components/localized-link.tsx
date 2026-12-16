"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/components/providers/language-provider";

/** next/link that keeps the current language prefix (/en, /zh, /ko, /es, /fr, /de, /it, /pt, /nl, /ar, /ru, /tr, /pl, /sv) on internal hrefs. */
export function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { localize } = useLanguage();
  const localized = typeof href === "string" ? localize(href) : href;
  return <Link href={localized} {...props} />;
}

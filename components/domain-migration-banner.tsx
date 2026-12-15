"use client";

import { useEffect, useState } from "react";

const DISMISSED_KEY =
  "domain-migration-banner-dismissed:ryusei-tsukamoto.meteora-cs.com";

export function DomainMigrationBanner() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISSED_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // localStorage が使えない環境ではバナーを表示したままにする
    }
  }, []);

  if (dismissed) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // 保存できなくても今回の表示は閉じる
    }
    setDismissed(true);
  };

  return (
    <div className="relative border-b border-black/10 bg-neutral-50 px-10 py-2 text-center text-xs leading-relaxed text-black/70 sm:text-sm">
      <p>
        ryusei-tsukamoto-portfolio.rb18vcarb.workers.devからryusei-tsukamoto.meteora-cs.comに変更されました
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="閉じる"
        className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-base leading-none text-black/50 transition-colors hover:bg-black/5 hover:text-black"
      >
        ×
      </button>
    </div>
  );
}

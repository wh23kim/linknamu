"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

type Props = { link: LinkItem; initialCount?: number };

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  function recordClick() {
    const body = JSON.stringify({ linkId: link.id });
    // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon 우선 사용
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/clicks", { method: "POST", body, keepalive: true }).catch(() => {});
    }
    if (count !== undefined) setCount(count + 1);
  }

  // mailto: 링크는 새 탭 대신 메일 앱을 바로 열도록 현재 창에서 처리
  const external = !link.url.startsWith("mailto:");

  return (
    <a
      href={link.url}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={recordClick}
      className="group relative flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-14 py-[18px] text-[15px] font-semibold shadow-[0_8px_24px_-12px_rgba(150,90,60,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(150,90,60,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      <span>{link.title}</span>
      {count !== undefined && (
        <span
          aria-label={`클릭 ${count.toLocaleString()}회`}
          className="absolute right-5 text-xs font-medium tabular-nums text-stone-500/80 dark:text-stone-400/80"
        >
          {count.toLocaleString()}
        </span>
      )}
    </a>
  );
}

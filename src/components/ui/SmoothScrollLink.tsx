"use client";

import type { MouseEvent, ReactNode } from "react";

/** 위쪽 고정 내비게이션에 가리지 않도록 남기는 여백 (globals.css의 scroll-padding-top과 같은 값) */
const HEADER_OFFSET = 80;

/** 천천히 출발해 천천히 멈춘다 */
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * 같은 페이지의 섹션(#id)으로 부드럽게 미끄러지듯 이동하는 링크.
 * 브라우저 기본 smooth 스크롤은 먼 거리를 짧게 몰아서 이동해 끊겨 보이므로, 거리에 맞춰 시간을 늘린다.
 * 동작 줄이기 설정을 켠 사용자에게는 바로 이동하고, 도착한 섹션을 페이드로 보여준다.
 */
export function SmoothScrollLink({
  targetId,
  className,
  children,
}: {
  targetId: string;
  className?: string;
  children: ReactNode;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById(targetId);
    // 새 탭 열기 등 기본 동작을 원하는 클릭은 그대로 둔다
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();

    const start = window.scrollY;
    const end = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    const distance = end - start;
    history.pushState(null, "", `#${targetId}`);

    // 동작 줄이기: 화면을 미끄러뜨리지 않고 바로 이동한 뒤, 도착한 섹션을 페이드로 보여준다
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: end, behavior: "instant" });
      target.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
      return;
    }

    // 거리에 비례하되 0.6~1.1초 사이
    const duration = Math.min(1100, Math.max(600, Math.abs(distance) * 0.45));
    const startTime = performance.now();

    function step(now: number) {
      const progress = Math.min(1, (now - startTime) / duration);
      window.scrollTo({ top: start + distance * easeInOutCubic(progress), behavior: "instant" });
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  return (
    <a href={`#${targetId}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

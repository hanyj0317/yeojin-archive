"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
}

/**
 * 상세 페이지 목차. 프로젝트 정보 카드 아래에서 함께 따라다니며,
 * 지금 보고 있는 섹션을 강조하고 누르면 해당 섹션으로 이동한다.
 */
export function ProjectToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    // 화면 위쪽 1/3 지점을 지나는 섹션을 현재 섹션으로 본다
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    // 프로젝트 정보 카드와 같은 인덱스 카드: 흰 종이, 노트 줄, 테이프. 기울기만 반대로.
    <nav
      aria-labelledby="project-toc-title"
      className="relative mt-8 rotate-[0.6deg] rounded-xl bg-surface p-5 shadow-[0_1px_0_rgb(14_26_51/0.04),0_10px_24px_-14px_rgb(20_54_158/0.35)] ring-1 ring-line/70"
    >
      <span
        aria-hidden
        className="absolute -top-3 left-8 h-6 w-14 -rotate-[5deg] rounded-[2px] bg-tape/90 shadow-[0_1px_2px_rgb(14_26_51/0.08)]"
      />
      <h2
        id="project-toc-title"
        className="border-b-2 border-cobalt/30 pb-2 text-lead font-semibold tracking-tight"
      >
        목차
      </h2>
      {/* 노트 줄: 28px마다 연한 파란 선 */}
      <ol className="bg-[linear-gradient(to_bottom,transparent_27px,rgb(30_75_210/0.14)_27px)] bg-[size:100%_28px] text-small leading-7">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative isolate inline-block transition-colors duration-200 ${
                  isActive ? "font-semibold text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {/* 현재 항목: 하늘색 형광펜 */}
                <span
                  aria-hidden
                  className={`absolute inset-x-[-4px] top-1/2 bottom-1.5 -z-10 origin-left -rotate-1 rounded-[2px] bg-sky transition-transform duration-300 ease-[var(--ease-spring)] ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

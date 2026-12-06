"use client";

import { useEffect, useRef, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
}

/**
 * 상세 페이지 목차. 프로젝트 정보 카드 아래에서 함께 따라다니며,
 * 지금 보고 있는 섹션을 강조하고 누르면 해당 섹션으로 이동한다.
 * 모바일에서는 목차 카드가 화면 위로 지나간 뒤 오른쪽 아래에 현재 섹션 버튼이 뜨고,
 * 누르면 아래에서 목차가 올라온다.
 */
export function ProjectToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const navRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const [cardPassed, setCardPassed] = useState(false);

  // 모바일 버튼 표시 기준: 목차 카드가 화면 위로 완전히 지나갔고, 아직 푸터에 닿지 않았을 때.
  // 카드를 한 번에 건너뛰는 스크롤(링크 이동 등)도 잡도록 스크롤 위치로 판단한다.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // 페이지 하단(푸터)이 보이기 시작하면 숨겨 푸터 내용을 가리지 않는다
      const footerTop = document.querySelector("body > footer, footer")?.getBoundingClientRect().top ?? Infinity;
      setCardPassed(nav.getBoundingClientRect().bottom < 0 && footerTop > window.innerHeight);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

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

  const activeLabel = items.find((item) => item.id === activeId)?.label ?? items[0].label;

  return (
    <>
      {/* 프로젝트 정보 카드와 같은 인덱스 카드: 흰 종이, 노트 줄, 테이프. 기울기만 반대로. */}
    <nav
      ref={navRef}
      aria-labelledby="project-toc-title"
      className="relative mt-8 rounded-xl bg-surface p-5 lg:rotate-[0.6deg] shadow-[0_1px_0_rgb(14_26_51/0.04),0_10px_24px_-14px_rgb(20_54_158/0.35)] ring-1 ring-line/70"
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
      <ol className="bg-[linear-gradient(to_bottom,transparent_26px,rgb(30_75_210/0.14)_26px,rgb(30_75_210/0.14)_27px,transparent_27px)] bg-[size:100%_28px] pb-1 text-small leading-7">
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

      {/* 모바일: 현재 섹션 버튼 → 아래에서 올라오는 목차 */}
      <button
        type="button"
        onClick={() => sheetRef.current?.showModal()}
        aria-haspopup="dialog"
        inert={!cardPassed}
        className={`fixed right-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 flex max-w-[70vw] items-center gap-2 rounded-full bg-ink py-2.5 pr-4 pl-3.5 text-small font-medium text-white shadow-[0_8px_24px_-8px_rgb(14_26_51/0.55)] transition-[opacity,translate,scale] duration-300 active:scale-95 lg:hidden ${
          cardPassed ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M3 4h10M3 8h10M3 12h6" />
        </svg>
        <span className="sr-only">목차 열기, 현재 섹션:</span>
        <span className="truncate">{activeLabel}</span>
      </button>

      <dialog
        ref={sheetRef}
        aria-labelledby="project-toc-sheet-title"
        // 바깥(배경)을 누르면 닫는다
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="mx-auto mt-auto mb-0 w-full max-w-none rounded-t-2xl bg-surface p-0 text-ink shadow-[0_-12px_32px_-12px_rgb(14_26_51/0.35)] backdrop:bg-ink/30 lg:hidden"
      >
        {/* 열릴 때 포커스를 시트 자체에 둔다. 첫 버튼(닫기)에 포커스 테두리가 뜨지 않게 한다. */}
        <div
          tabIndex={-1}
          autoFocus
          className="px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] outline-none"
        >
          <span aria-hidden className="mx-auto mb-4 block h-1 w-10 rounded-full bg-line" />
          <div className="flex items-center justify-between border-b-2 border-cobalt/30 pb-2">
            <h2 id="project-toc-sheet-title" className="text-lead font-semibold tracking-tight">
              목차
            </h2>
            <button
              type="button"
              onClick={() => sheetRef.current?.close()}
              className="-mr-2 rounded-md px-2 py-1 text-small text-muted"
            >
              닫기
            </button>
          </div>
          <ol className="mt-1 text-body">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id} className="border-b border-line/70 last:border-b-0">
                  <a
                    href={`#${item.id}`}
                    onClick={() => sheetRef.current?.close()}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between py-3 ${isActive ? "font-semibold text-ink" : "text-muted"}`}
                  >
                    {item.label}
                    {isActive && <span aria-hidden className="size-2 rounded-full bg-cobalt" />}
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </dialog>
    </>
  );
}

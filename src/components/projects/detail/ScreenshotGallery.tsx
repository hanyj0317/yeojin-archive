"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImageLightbox, type LightboxImage } from "@/components/ui/ImageLightbox";

export interface GalleryGroup {
  category: string;
  description?: string;
  images: { src: string; caption?: string; width: number; height: number }[];
}

/**
 * 스크린샷 갤러리: 큰 화면 분류(단계) → 세부 기능(화면) 2단계로 보여준다.
 * - 분류가 여러 개면 맨 위에 전체 흐름을 번호 순서로 보여주고, 누르면 해당 분류로 이동한다.
 * - 분류마다 번호·제목·설명, 그 아래 화면과 캡션.
 * - 이미지 원래 비율 유지: 세로 화면은 한 줄에 3장, 가로 화면은 한 줄에 2장.
 * - 이미지를 누르면 Lightbox로 크게 보고, 분류를 넘나들며 넘길 수 있다.
 * - 위쪽 흐름 막대가 화면 밖으로 나가 있고 갤러리를 보고 있는 동안에는
 *   오른쪽 가운데에 단계 메뉴가 떠서 현재 단계를 표시한다 (데스크톱).
 *   모바일에서는 상단 메뉴 바로 아래에 가로 막대로 붙어, 옆으로 밀어 단계를 고른다.
 */
export function ScreenshotGallery({ title, groups }: { title: string; groups: GalleryGroup[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visibleGroups = groups.filter((group) => group.images.length > 0);
  const showFlow = visibleGroups.length > 1;

  const flat: LightboxImage[] = visibleGroups.flatMap((group) =>
    group.images.map((image, i) => ({
      src: image.src,
      alt: image.caption
        ? `${title} ${group.category} ${image.caption} 화면`
        : `${title} ${group.category} 이미지 ${i + 1}`,
      caption: image.caption ? `${group.category} - ${image.caption}` : group.category,
    })),
  );

  // 각 분류의 첫 이미지가 전체 목록에서 몇 번째인지
  const starts = visibleGroups.map((_, g) =>
    visibleGroups.slice(0, g).reduce((sum, group) => sum + group.images.length, 0),
  );

  const sectionId = (g: number) => `screens-${g + 1}`;

  // 떠 있는 단계 메뉴: 표시 여부와 현재 단계
  const flowRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [flowInView, setFlowInView] = useState(true);
  const [bodyInView, setBodyInView] = useState(false);
  const [endInView, setEndInView] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const mobileBarRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!showFlow) return;
    const flowEl = flowRef.current;
    const bodyEl = bodyRef.current;
    const endEl = endRef.current;
    if (!flowEl || !bodyEl || !endEl) return;

    // 흐름 막대는 상단 고정 헤더(64px) 아래에 "전부" 보일 때만 보이는 것으로 친다.
    // 헤더에 조금이라도 가려지기 시작하면 떠 있는 메뉴를 띄운다.
    const flowObserver = new IntersectionObserver(
      ([entry]) => setFlowInView(entry.isIntersecting && entry.intersectionRatio >= 0.99),
      { rootMargin: "-64px 0px 0px 0px", threshold: [0, 0.99, 1] },
    );
    flowObserver.observe(flowEl);

    const visibility = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === bodyEl) setBodyInView(entry.isIntersecting);
        if (entry.target === endEl) setEndInView(entry.isIntersecting);
      }
    });
    visibility.observe(bodyEl);
    visibility.observe(endEl);

    // 화면 가운데 띠를 지나는 분류를 현재 단계로 본다
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveStep(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    bodyEl.querySelectorAll("section[data-step]").forEach((el) => spy.observe(el));

    return () => {
      flowObserver.disconnect();
      visibility.disconnect();
      spy.disconnect();
    };
  }, [showFlow]);

  // 흐름 막대가 위로 사라진 뒤부터, 갤러리 끝에 닿기 전까지만 보여준다
  const showFloating = showFlow && bodyInView && !flowInView && !endInView;

  // 모바일 막대: 현재 단계가 막대 안에서 보이도록 가로로 맞춘다
  useEffect(() => {
    const bar = mobileBarRef.current;
    if (!bar || !showFloating) return;
    const item = bar.children[activeStep] as HTMLElement | undefined;
    if (!item) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bar.scrollTo({ left: item.offsetLeft - 20, behavior: reduce ? "instant" : "smooth" });
  }, [activeStep, showFloating]);

  return (
    <>
      {showFlow && (
        <nav ref={flowRef} aria-label="화면 흐름" className="-mx-1 mb-10 overflow-x-auto px-1 pb-2">
          <ol className="relative flex w-max gap-3">
            {/* 단계들을 잇는 점선 */}
            <span aria-hidden className="absolute top-3.5 right-6 left-6 border-t border-dashed border-line" />
            {visibleGroups.map((group, g) => (
              <li key={group.category} className="relative">
                <a
                  href={`#${sectionId(g)}`}
                  className="group flex flex-col items-center gap-2 rounded-lg px-1.5 py-0.5 text-center"
                >
                  <StepTape n={g + 1} />
                  <span className="text-caption whitespace-nowrap text-muted transition-colors group-hover:text-ink">
                    {group.category}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div ref={bodyRef} className="flex flex-col gap-14">
        {visibleGroups.map((group, g) => {
          const start = starts[g];
          const headingId = `${sectionId(g)}-title`;
          return (
            <section
              key={group.category}
              id={sectionId(g)}
              data-step={g}
              aria-labelledby={headingId}
              className="scroll-mt-16 lg:scroll-mt-24"
            >
              <SectionHeader
                headingId={headingId}
                number={showFlow ? g + 1 : undefined}
                title={group.category}
                description={group.description}
              />

              {/* 6칸 격자: 세로 화면은 2칸(한 줄에 3장), 가로 화면은 3칸(한 줄에 2장) */}
              <ul className="grid grid-cols-2 items-start gap-x-4 gap-y-6 sm:grid-cols-6">
                {group.images.map((image, i) => {
                  const isLandscape = image.width > image.height;
                  return (
                    <li key={image.src} className={isLandscape ? "col-span-2 sm:col-span-3" : "sm:col-span-2"}>
                      <figure>
                        <button
                          type="button"
                          onClick={() => setOpenIndex(start + i)}
                          className="group block w-full overflow-hidden rounded-lg bg-cobalt-soft ring-1 ring-line"
                        >
                          <Image
                            src={image.src}
                            alt={flat[start + i].alt}
                            width={image.width}
                            height={image.height}
                            quality={90}
                            sizes={
                              isLandscape
                                ? "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                                : "(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                            }
                            className="h-auto w-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-[1.02]"
                          />
                          <span className="sr-only">크게 보기</span>
                        </button>
                        {image.caption && (
                          <figcaption className="mt-2 text-caption leading-snug text-ink break-keep">
                            {image.caption}
                          </figcaption>
                        )}
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      {/* 갤러리 끝 표시: 화면에 들어오면 떠 있는 단계 메뉴를 숨긴다 */}
      <div ref={endRef} aria-hidden className="h-px" />

      {showFlow && (
        <nav
          aria-label="화면 흐름 바로가기"
          inert={!showFloating}
          className={`fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 transition-[opacity,translate] duration-300 ease-[var(--ease-spring)] lg:block xl:right-8 ${
            showFloating ? "opacity-100" : "pointer-events-none translate-x-4 opacity-0"
          }`}
        >
          <ol className="relative flex flex-col items-end gap-2.5">
            {visibleGroups.map((group, g) => {
              const isActive = g === activeStep;
              return (
                <li key={group.category} className="relative">
                  <a
                    href={`#${sectionId(g)}`}
                    aria-current={isActive ? "step" : undefined}
                    className="group flex items-center gap-2"
                  >
                    {/* 현재 단계는 이름을 항상, 나머지는 마우스를 올렸을 때만 보여준다 */}
                    <span
                      className={`rounded-md bg-surface px-2.5 py-0.5 text-caption whitespace-nowrap shadow-[0_2px_8px_-2px_rgb(14_26_51/0.15)] ring-1 ring-line transition-opacity duration-200 ${
                        isActive
                          ? "font-semibold text-ink opacity-100"
                          : "text-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                      }`}
                    >
                      {group.category}
                    </span>
                    <StepTape n={g + 1} active={isActive} size="small" />
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      {showFlow && (
        <nav
          aria-label="화면 흐름 바로가기"
          inert={!showFloating}
          className={`fixed inset-x-0 top-16 z-30 border-b border-line bg-paper/95 backdrop-blur transition-[opacity,translate] duration-300 lg:hidden ${
            showFloating ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <ol ref={mobileBarRef} className="flex gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {visibleGroups.map((group, g) => {
              const isActive = g === activeStep;
              return (
                <li key={group.category} className="shrink-0">
                  <a
                    href={`#${sectionId(g)}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`group flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1.5 transition-colors ${
                      isActive ? "bg-surface ring-1 ring-line" : "active:bg-surface"
                    }`}
                  >
                    <StepTape n={g + 1} active={isActive} size="small" />
                    <span
                      className={`text-caption whitespace-nowrap ${isActive ? "font-semibold text-ink" : "text-muted"}`}
                    >
                      {group.category}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <ImageLightbox images={flat} index={openIndex} onIndexChange={setOpenIndex} />
    </>
  );
}

/** 테이프 라벨마다 기울기를 조금씩 달리해 손으로 붙인 느낌을 낸다 */
const TAPE_TILTS = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1", "-rotate-3"];

/**
 * 하늘색 마스킹테이프 번호 라벨. 단계 제목, 위쪽 흐름 막대, 따라다니는 표시자가 함께 쓴다.
 * - active: 진한 하늘색 (현재 단계)
 * - 기본: 연한 하늘색, 링크 안에서는 hover/focus 시 진해진다
 */
function StepTape({
  n,
  active = false,
  size = "default",
}: {
  n: number;
  active?: boolean;
  size?: "default" | "small" | "large";
}) {
  const sizeClass = {
    small: "px-2 py-0.5 text-[0.75rem]",
    default: "px-2.5 py-1 text-caption",
    large: "px-3 py-1 text-small",
  }[size];

  return (
    <span
      aria-hidden
      className={`inline-block rounded-[3px] font-bold tabular-nums transition-[color,background-color,scale] duration-200 ${sizeClass} ${
        TAPE_TILTS[(n - 1) % TAPE_TILTS.length]
      } ${
        active
          ? "scale-110 bg-sky text-cobalt-deep shadow-[0_1px_3px_rgb(20_54_158/0.22)]"
          : "bg-sky/40 text-cobalt-deep/50 group-hover:bg-sky group-hover:text-cobalt-deep group-focus-visible:bg-sky group-focus-visible:text-cobalt-deep"
      }`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** 분류 제목: 하늘색 테이프 번호 + 제목, 아래에 설명 */
function SectionHeader({
  headingId,
  number,
  title,
  description,
}: {
  headingId: string;
  number?: number;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-6">
      <div className="flex items-center gap-3">
        {number !== undefined && <StepTape n={number} active size="large" />}
        <h3 id={headingId} className="text-title leading-tight font-semibold tracking-tight">
          {title}
        </h3>
      </div>
      {description && <p className="mt-2 text-small text-muted break-keep">{description}</p>}
    </header>
  );
}

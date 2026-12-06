"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export interface LightboxImage {
  src: string;
  alt: string;
  /** 이미지 아래에 보여줄 설명 */
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  /** 열려 있는 이미지 위치. null이면 닫힘 */
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

/**
 * 이미지 확대 보기. 브라우저 기본 <dialog>를 써서 Esc 닫기·포커스 가두기를 그대로 얻는다.
 * 좌우 방향키 또는 버튼으로 이전·다음 이미지를 본다. 배경을 누르면 닫힌다.
 * 넘길 때 이전 이미지는 바로 숨기고, 새 이미지를 받는 동안 로딩 표시를 보여준다.
 * 앞뒤 이미지는 미리 받아 두어 대부분 기다림 없이 넘어가게 한다.
 */
export function ImageLightbox({ images, index, onIndexChange }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const total = images.length;
  const go = (step: number) => {
    if (index === null) return;
    onIndexChange((index + step + total) % total);
  };

  const current = index !== null ? images[index] : null;
  // 다 받아진 이미지 주소. 현재 이미지와 다르면 아직 받는 중이다.
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const isLoading = current !== null && current.src !== loadedSrc;
  const neighbors =
    index !== null && total > 1
      ? [images[(index + 1) % total], images[(index - 1 + total) % total]].filter((image) => image.src !== current?.src)
      : [];

  return (
    <dialog
      ref={dialogRef}
      aria-label="이미지 확대 보기"
      onClose={() => onIndexChange(null)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
      }}
      onClick={(event) => {
        // 이미지 바깥(배경)을 누르면 닫는다
        if (event.target === event.currentTarget) onIndexChange(null);
      }}
      className="m-auto h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
    >
      {current && (
        <div
          className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
          onClick={(event) => {
            if (event.target === event.currentTarget) onIndexChange(null);
          }}
        >
          <div className="relative h-full max-h-[76dvh] w-full max-w-6xl">
            {/* key로 이미지마다 새로 그려, 다음 이미지를 받는 동안 이전 이미지가 남아 보이지 않게 한다 */}
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              quality={90}
              onLoad={() => setLoadedSrc(current.src)}
              className={`object-contain transition-opacity duration-200 ${isLoading ? "opacity-0" : "opacity-100"}`}
            />
            {isLoading && (
              <div role="status" className="absolute inset-0 grid place-items-center">
                <span aria-hidden className="size-9 animate-spin rounded-full border-[3px] border-white/25 border-t-white" />
                <span className="sr-only">이미지를 불러오는 중</span>
              </div>
            )}
          </div>

          {/* 앞뒤 이미지를 같은 크기 설정으로 미리 받아 둔다 (화면에는 보이지 않음) */}
          <div aria-hidden className="pointer-events-none fixed top-0 left-0 h-px w-px overflow-hidden opacity-0">
            {neighbors.map((image) => (
              <div key={image.src} className="relative h-px w-px">
                <Image src={image.src} alt="" fill sizes="100vw" quality={90} loading="eager" />
              </div>
            ))}
          </div>

          {current.caption && (
            <p className="text-center text-body text-white break-keep">{current.caption}</p>
          )}

          <div className="flex items-center gap-3 text-small text-white">
            {total > 1 && (
              <LightboxButton label="이전 이미지" onClick={() => go(-1)}>
                <path d="M10 3 5 8l5 5" />
              </LightboxButton>
            )}
            <p aria-live="polite" className="min-w-16 text-center tabular-nums">
              {index! + 1} / {total}
            </p>
            {total > 1 && (
              <LightboxButton label="다음 이미지" onClick={() => go(1)}>
                <path d="m6 3 5 5-5 5" />
              </LightboxButton>
            )}
            <LightboxButton label="닫기" onClick={() => onIndexChange(null)} autoFocus>
              <path d="M4 4l8 8M12 4l-8 8" />
            </LightboxButton>
          </div>
        </div>
      )}
    </dialog>
  );
}

function LightboxButton({
  label,
  onClick,
  autoFocus,
  children,
}: {
  label: string;
  onClick: () => void;
  autoFocus?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      autoFocus={autoFocus}
      className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
    >
      <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </button>
  );
}

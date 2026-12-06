"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageLightbox } from "./ImageLightbox";

export interface ZoomableImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** 이미지 아래 설명 */
  caption?: string;
  /** 이미지 위 짧은 이름표. 예: 개선 전 */
  label?: string;
}

/**
 * 눌러서 크게 볼 수 있는 이미지 묶음. 레이아웃(격자 칸 수)은 className으로 정한다.
 * 스크린샷 갤러리 밖에서 쓰는 구조도·전후 비교 화면용.
 */
export function ZoomableImages({
  images,
  className,
  sizes,
}: {
  images: ZoomableImage[];
  className?: string;
  sizes: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ul className={className}>
        {images.map((image, i) => (
          <li key={image.src}>
            <figure>
              {image.label && (
                <p className="mb-2 text-caption font-semibold text-muted">{image.label}</p>
              )}
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group block w-full overflow-hidden rounded-lg bg-surface ring-1 ring-line"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  quality={90}
                  sizes={sizes}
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
        ))}
      </ul>
      <ImageLightbox
        images={images.map(({ src, alt, caption, label }) => ({
          src,
          alt,
          caption: [label, caption].filter(Boolean).join(": ") || undefined,
        }))}
        index={openIndex}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}

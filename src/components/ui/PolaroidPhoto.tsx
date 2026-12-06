import type { CSSProperties } from "react";
import Image from "next/image";

/** 손으로 찢은 하늘색 마스킹테이프: 양 끝을 들쭉날쭉하게 자르고, 반투명 바탕에 옅은 결을 넣는다 */
const tornTapeStyle: CSSProperties = {
  backgroundColor: "rgb(150 205 240 / 0.78)",
  backgroundImage: "repeating-linear-gradient(100deg, rgb(255 255 255 / 0.14) 0 2px, transparent 2px 7px)",
  clipPath:
    "polygon(3% 0%, 97% 0%, 100% 9%, 96% 20%, 99% 32%, 95% 44%, 100% 57%, 96% 69%, 99% 81%, 95% 92%, 98% 100%, 2% 100%, 5% 90%, 0% 79%, 4% 67%, 1% 55%, 5% 43%, 0% 31%, 4% 19%, 1% 8%)",
};

/**
 * 테이프로 붙여 둔 폴라로이드 사진. 아래 넓은 여백에 손글씨 캡션을 적을 수 있다.
 */
export function PolaroidPhoto({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="relative mx-auto w-full max-w-[17rem] rotate-[3deg] bg-white px-4 pt-9 pb-2 shadow-[0_1px_0_rgb(14_26_51/0.04),0_14px_36px_-14px_rgb(20_54_158/0.35)] sm:max-w-[19rem] lg:mr-0 lg:ml-auto">
      <div className="relative aspect-square overflow-hidden bg-paper">
        <Image src={src} alt={alt} fill sizes="(min-width: 640px) 280px, 248px" className="object-cover" priority />
      </div>
      {/* 폴라로이드의 넓은 아래 여백. 캡션이 없어도 높이는 유지한다 */}
      <div className="flex h-11 items-start justify-center pt-3">
        {caption && (
          <figcaption className="font-hand text-[1.5rem] leading-none text-ink/75">{caption}</figcaption>
        )}
      </div>
      {/* 위쪽 테이프: 하늘색 마스킹테이프를 손으로 찢어 붙인 느낌 */}
      <span
        aria-hidden
        style={tornTapeStyle}
        className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-[5deg]"
      />
    </figure>
  );
}

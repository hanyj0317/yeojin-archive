import type { CSSProperties } from "react";
import Image from "next/image";
import { estimateTitleUnits } from "@/lib/text";
import type { Project } from "@/types/project";

export type ThumbnailTone = "cobalt" | "sky" | "soft";

interface ProjectThumbnailProps {
  project: Pick<Project, "title" | "thumbnail" | "category">;
  sizes: string;
  eager?: boolean;
  size?: "default" | "large";
  tone?: ThumbnailTone;
  /** 모서리 반경 클래스. 카드 안에 들어갈 때 더 작게 쓴다. */
  radius?: string;
}

const toneStyles: Record<ThumbnailTone, string> = {
  cobalt:
    "bg-cobalt text-white bg-[linear-gradient(to_right,rgb(255_255_255/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.08)_1px,transparent_1px)]",
  sky: "bg-sky text-cobalt-deep bg-[linear-gradient(to_right,rgb(20_54_158/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(20_54_158/0.08)_1px,transparent_1px)]",
  soft: "bg-cobalt-soft text-cobalt bg-[linear-gradient(to_right,rgb(30_75_210/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(30_75_210/0.08)_1px,transparent_1px)]",
};

/**
 * 프로젝트 대표 이미지. 이미지가 없으면 모눈 패널 위에 프로젝트명을 보여준다.
 */
export function ProjectThumbnail({
  project,
  sizes,
  eager = false,
  size = "default",
  tone = "soft",
  radius = "rounded-2xl",
}: ProjectThumbnailProps) {
  const isLarge = size === "large";

  return (
    <div className={`@container relative aspect-[16/10] overflow-hidden ${radius}`}>
      {project.thumbnail ? (
        <Image
          src={project.thumbnail}
          alt={`${project.title} 대표 화면`}
          fill
          sizes={sizes}
          // 썸네일에도 화면 속 글자가 많아 기본 75보다 높은 품질로 보여준다.
          quality={90}
          loading={eager ? "eager" : "lazy"}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden
          className={`flex h-full flex-col justify-between bg-[size:28px_28px] p-5 sm:p-6 ${toneStyles[tone]}`}
        >
          <span className="text-caption opacity-70">{project.category}</span>
          {/*
            제목 글씨 크기 자동 조절: 패널 너비(100cqi) - 좌우 여백을 제목 글자 폭으로 나눈다.
            large 28px ~ 64px, default 20px ~ 28px. 최소 크기로도 넘치면 두 줄로 내려간다.
          */}
          <span
            style={{ "--title-units": estimateTitleUnits(project.title) } as CSSProperties}
            className={`font-semibold leading-[1.05] tracking-[-0.03em] break-keep ${
              isLarge
                ? "text-[length:clamp(1.75rem,calc((100cqi_-_48px)_/_var(--title-units)),4rem)]"
                : "text-[length:clamp(1.25rem,calc((100cqi_-_40px)_/_var(--title-units)),1.75rem)]"
            }`}
          >
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
}

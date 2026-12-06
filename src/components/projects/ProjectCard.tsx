import type { CSSProperties } from "react";
import Link from "next/link";
import type { Project } from "@/types/project";
import { estimateTitleUnits } from "@/lib/text";
import { TechStackList } from "@/components/ui/TechStackBadge";
import { ProjectThumbnail, type ThumbnailTone } from "./ProjectThumbnail";

/**
 * 노트에 붙여 둔 인덱스 카드. 위치(index)에 따라 기울기·테이프·썸네일 톤이 조금씩 달라진다.
 * hover/focus 시 카드가 똑바로 서며 들린다.
 */
const tilts = [
  "-rotate-[1.2deg]",
  "rotate-[0.9deg]",
  "-rotate-[0.5deg]",
  "rotate-[1.3deg]",
  "-rotate-[0.9deg]",
  "rotate-[0.4deg]",
];
const tapes = [
  "left-8 -rotate-6",
  "right-10 rotate-[4deg]",
  "left-1/2 -translate-x-1/2 -rotate-2",
  "right-1/3 -rotate-3",
];
const tones: ThumbnailTone[] = ["soft", "sky", "cobalt"];

// 노트 줄: 28px마다 연한 파란 선. 텍스트 행은 모두 leading-7(28px)로 맞춘다.
const ruled =
  "bg-[linear-gradient(to_bottom,transparent_26px,rgb(30_75_210/0.14)_26px,rgb(30_75_210/0.14)_27px,transparent_27px)] bg-[size:100%_28px]";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className="group relative">
      <div
        className={`relative transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-translate-y-2 group-hover:rotate-0 group-focus-within:-translate-y-2 group-focus-within:rotate-0 ${
          tilts[index % tilts.length]
        }`}
      >
        <span
          aria-hidden
          className={`absolute -top-3 z-10 h-6 w-16 rounded-[2px] bg-tape/90 shadow-[0_1px_2px_rgb(14_26_51/0.08)] ${
            tapes[index % tapes.length]
          }`}
        />

        <div className="@container rounded-xl bg-surface p-3 shadow-[0_1px_0_rgb(14_26_51/0.04),0_10px_24px_-14px_rgb(20_54_158/0.35)] ring-1 ring-line/70 transition-shadow duration-500 group-hover:shadow-[0_1px_0_rgb(14_26_51/0.04),0_22px_40px_-18px_rgb(20_54_158/0.45)]">
          <ProjectThumbnail
            project={project}
            tone={tones[index % tones.length]}
            radius="rounded-lg"
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
          />

          <div className={`mt-3 px-2 pb-1 ${ruled}`}>
            {/*
              제목은 한 줄을 통째로 쓴다. 글씨 크기 자동 조절(15px ~ 21px):
              제목 칸 = 카드 너비(100cqi) - 좌우 여백(16px), 이를 제목 글자 폭(em)으로 나눈다.
            */}
            <h3
              style={{ "--title-units": estimateTitleUnits(project.title) } as CSSProperties}
              className="text-[length:clamp(0.9375rem,calc((100cqi_-_16px)_/_var(--title-units)),1.3125rem)] leading-7 font-semibold tracking-tight break-keep"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors after:absolute after:inset-0 after:rounded-xl group-hover:text-cobalt"
              >
                {project.title}
              </Link>
            </h3>
            <dl className="flex items-baseline justify-between gap-3 text-caption leading-7">
              <div>
                <dt className="sr-only">개발 분야</dt>
                <dd className="font-medium text-cobalt">
                  {[project.category, ...(project.additionalCategories ?? [])].join(", ")}
                </dd>
              </div>
              <div>
                <dt className="sr-only">개발 기간</dt>
                <dd className="text-muted">{project.period}</dd>
              </div>
            </dl>
            <p className="line-clamp-2 min-h-14 text-small leading-7 text-muted">
              {project.description}
            </p>
          </div>

          {project.techStack.length > 0 && (
            <div className="px-2 pt-2 pb-1">
              <TechStackList items={project.techStack} max={4} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

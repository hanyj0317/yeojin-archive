import Link from "next/link";
import type { Project } from "@/types/project";
import { AwardNotes } from "../AwardNotes";
import { ProjectThumbnail } from "../ProjectThumbnail";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectMetrics } from "./ProjectMetrics";

/**
 * 상세 페이지 상단: 분야·기간, 제목, 소개, 수상 메모, 서비스 지표, 외부 링크 + 테이프로 붙인 대표 이미지.
 */
export function ProjectHeader({ project }: { project: Project }) {
  return (
    <header className="grid items-center gap-12 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-small text-muted transition-colors hover:text-cobalt"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 3 5 8l5 5" />
          </svg>
          전체 프로젝트
        </Link>

        <AwardNotes awards={project.awards} className="mt-8 -mb-2 -ml-1" />

        <dl className="mt-6 flex gap-6 text-small">
          <div>
            <dt className="sr-only">개발 분야</dt>
            <dd className="font-medium text-cobalt">{project.category}</dd>
          </div>
          <div>
            <dt className="sr-only">개발 기간</dt>
            <dd className="text-muted">{project.period}</dd>
          </div>
        </dl>

        <h1 className="mt-3 text-display leading-[1.12] font-semibold tracking-[-0.035em] break-keep text-ink sm:text-hero">
          {project.title}
        </h1>
        <p className="mt-6 max-w-xl text-lead leading-relaxed text-muted">{project.description}</p>

        <ProjectMetrics metrics={project.metrics} className="mt-8" />

        <ProjectLinks links={project.links} title={project.title} className="mt-8" />
      </div>

      <div className="lg:col-span-5">
        <div className="relative mx-auto max-w-md rotate-[1.5deg] lg:mr-0">
          <span
            aria-hidden
            className="absolute -top-3 left-10 z-10 h-6 w-20 -rotate-6 rounded-[2px] bg-tape/90 shadow-[0_1px_2px_rgb(14_26_51/0.08)]"
          />
          <div className="rounded-2xl shadow-[0_1px_0_rgb(14_26_51/0.04),0_16px_40px_-16px_rgb(20_54_158/0.4)]">
            <ProjectThumbnail
              project={{
                title: project.title,
                category: project.category,
                thumbnail: project.overview ?? project.thumbnail,
              }}
              sizes="(min-width: 1024px) 448px, 100vw"
              size="large"
              tone="cobalt"
              eager
            />
          </div>
        </div>
      </div>
    </header>
  );
}

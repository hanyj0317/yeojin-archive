import Link from "next/link";
import type { Project } from "@/types/project";
import { TechStackList } from "@/components/ui/TechStackBadge";
import { AwardNotes } from "./AwardNotes";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface FeaturedProjectProps {
  project: Project;
  eager?: boolean;
  /** true면 데스크톱에서 이미지를 오른쪽에 둔다 (대표 프로젝트를 지그재그로 배치) */
  reverse?: boolean;
}

export function FeaturedProject({ project, eager = false, reverse = false }: FeaturedProjectProps) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden
        className={`block transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5 lg:col-span-7 ${
          reverse ? "hover:rotate-[0.6deg] lg:order-last" : "hover:rotate-[-0.6deg]"
        }`}
      >
        <ProjectThumbnail
          project={project}
          sizes="(min-width: 1024px) 640px, 100vw"
          eager={eager}
          size="large"
          tone="cobalt"
        />
      </Link>

      <div className="relative flex flex-col gap-5 lg:col-span-5">
        <AwardNotes awards={project.awards} className="-mb-2 -ml-1" />
        <dl className="flex gap-6 text-caption">
          <div>
            <dt className="sr-only">개발 분야</dt>
            <dd className="font-medium text-cobalt">{project.category}</dd>
          </div>
          <div>
            <dt className="sr-only">개발 기간</dt>
            <dd className="text-muted">{project.period}</dd>
          </div>
        </dl>
        <h3 className="text-title font-semibold leading-tight tracking-tight sm:text-display">
          {project.title}
        </h3>
        <p className="max-w-prose text-muted">{project.description}</p>
        <TechStackList items={project.techStack} />
        <Link
          href={`/projects/${project.slug}`}
          className="mt-2 inline-flex w-fit items-center rounded-full bg-cobalt px-5 py-2.5 text-small font-medium text-white transition-[transform,background-color] duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:bg-cobalt-deep active:scale-[0.97]"
        >
          {project.title} 자세히 보기
        </Link>
      </div>
    </article>
  );
}

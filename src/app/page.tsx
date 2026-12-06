import Link from "next/link";
import { SmoothScrollLink } from "@/components/ui/SmoothScrollLink";
import type { ReactNode } from "react";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { HeroCardStack } from "@/components/projects/HeroCardStack";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectTimeline } from "@/components/projects/ProjectTimeline";
import {
  getAllProjects,
  getCategoryCounts,
  getFeaturedProjects,
  getProjectTimeline,
} from "@/lib/projects";

export default function HomePage() {
  const projects = getAllProjects();
  const featured = getFeaturedProjects();
  const timeline = getProjectTimeline();
  const categories = getCategoryCounts();

  return (
    <>
      {/* Hero: 모눈 노트처럼 점 격자를 깔고 아래로 흐리게 */}
      <div className="relative isolate overflow-x-clip">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(30_75_210/0.16)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
        />
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-display leading-[1.12] font-semibold tracking-[-0.035em] text-cobalt-deep sm:text-hero">
              오래 쓰고 싶은
              <br />
              화면을 만듭니다.
            </h1>
            <p className="mt-8 max-w-2xl text-lead leading-relaxed text-muted">
              처음 봐도 쉽고, 쓰는 동안 거슬리지 않아야 서비스를 오래 씁니다.{" "}
              <br className="hidden sm:block" />
              그런 화면을 고민하며 만든 프로젝트들을 모았습니다.
            </p>
            <SmoothScrollLink
              targetId="projects"
              className="mt-10 inline-flex items-center rounded-full bg-ink px-6 py-3 text-small font-medium text-white transition-[transform,background-color] duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:bg-cobalt active:scale-[0.97]"
            >
              프로젝트 둘러보기
            </SmoothScrollLink>
            <Link
              href="/about"
              className="group mt-10 ml-3 inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-small font-medium text-ink transition-colors hover:text-cobalt"
            >
              About me
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>

          <div className="lg:col-span-5">
            <HeroCardStack projects={featured} />
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
      {featured.length > 0 && (
        <Section id="featured" title="Featured Projects">
          <div className="flex flex-col gap-20">
            {featured.map((project, index) => (
              <FeaturedProject
                key={project.id}
                project={project}
                eager={index === 0}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
        </Section>
      )}

      <Section id="projects" title="All Projects" count={projects.length}>
        {projects.length > 0 ? (
          <ProjectGrid projects={projects} categories={categories} />
        ) : (
          <p className="text-muted">아직 등록된 프로젝트가 없습니다.</p>
        )}
      </Section>

      {timeline.length > 0 && (
        <Section id="timeline" title="Timeline">
          <ProjectTimeline years={timeline} />
        </Section>
      )}
      </div>
    </>
  );
}

function Section({
  id,
  title,
  count,
  children,
}: {
  id: string;
  title: string;
  count?: number;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 sm:py-24">
      <h2
        id={`${id}-title`}
        className="mb-10 flex items-baseline gap-3 text-title font-semibold tracking-tight"
      >
        {title}
        {count !== undefined && (
          <span className="text-lead font-normal text-muted tabular-nums">{count}</span>
        )}
      </h2>
      {children}
    </section>
  );
}

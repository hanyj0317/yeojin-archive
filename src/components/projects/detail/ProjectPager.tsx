import Link from "next/link";
import type { Project } from "@/types/project";

/** 이전·다음 프로젝트로 이동. 데이터 순서를 따른다. */
export function ProjectPager({
  previous,
  next,
}: {
  previous: Project | null;
  next: Project | null;
}) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="다른 프로젝트" className="grid gap-4 border-t border-line py-12 sm:grid-cols-2">
      {previous ? <PagerLink project={previous} label="이전 프로젝트" /> : <span />}
      {next && <PagerLink project={next} label="다음 프로젝트" align="end" />}
    </nav>
  );
}

function PagerLink({
  project,
  label,
  align = "start",
}: {
  project: Project;
  label: string;
  align?: "start" | "end";
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative isolate flex flex-col gap-1 rounded-xl p-4 ${
        align === "end" ? "sm:items-end sm:text-right" : ""
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 scale-x-0 rounded-xl bg-cobalt-soft transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
          align === "end" ? "origin-right" : "origin-left"
        }`}
      />
      <span className="text-caption text-muted">{label}</span>
      <span className="text-lead font-semibold tracking-tight break-keep transition-colors group-hover:text-cobalt">
        {project.title}
      </span>
    </Link>
  );
}

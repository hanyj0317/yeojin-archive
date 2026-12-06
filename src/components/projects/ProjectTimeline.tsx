import Link from "next/link";
import type { TimelineItem, TimelineYear } from "@/lib/projects";

/**
 * 프로젝트 타임라인. 시작 연도별로 묶고, 세로선 위에 개발 기간(숫자)과 프로젝트를 차례로 놓는다.
 * 작은 프로젝트는 상세 페이지가 없어 링크 없이 흐리게 보여준다.
 */
export function ProjectTimeline({ years }: { years: TimelineYear[] }) {
  return (
    <div className="flex flex-col gap-10">
      {years.map(({ year, items }) => (
        <section key={year} aria-labelledby={`timeline-${year}`} className="grid gap-4 sm:grid-cols-[6rem_1fr] sm:gap-8">
          <h3
            id={`timeline-${year}`}
            className="text-lead font-semibold tracking-tight text-cobalt tabular-nums sm:pt-3"
          >
            {year}
          </h3>

          <ol className="relative">
            {/* 항목을 잇는 세로선 */}
            <span aria-hidden className="absolute top-4 bottom-4 left-[0.3125rem] w-px bg-line" />
            {items.map((item) => (
              <li key={item.id}>
                {item.href ? (
                  <Link href={item.href} className="group relative grid grid-cols-[0.75rem_1fr] items-start gap-x-5 py-3">
                    <TimelineRow item={item} />
                  </Link>
                ) : (
                  <div className="relative grid grid-cols-[0.75rem_1fr] items-start gap-x-5 py-3">
                    <TimelineRow item={item} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function TimelineRow({ item }: { item: TimelineItem }) {
  return (
    <>
      <span
        aria-hidden
        className={`relative z-10 mt-[0.4rem] size-[0.6875rem] rounded-full border-2 bg-paper ${
          item.small
            ? "border-line"
            : "border-cobalt transition-colors duration-300 group-hover:bg-cobalt group-focus-visible:bg-cobalt"
        }`}
      />
      <span className="grid min-w-0 gap-x-6 gap-y-0.5 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline">
        <span className="text-small text-muted tabular-nums">{item.period}</span>
        <span
          className={
            item.small
              ? "font-medium tracking-tight text-muted"
              : "font-semibold tracking-tight transition-[color,transform] duration-300 ease-[var(--ease-spring)] group-hover:translate-x-1 group-hover:text-cobalt group-focus-visible:text-cobalt"
          }
        >
          {item.title}
        </span>
        <span className={`text-caption font-medium ${item.small ? "text-muted" : "text-cobalt"}`}>
          {item.small ? `${item.category} / Mini Project` : item.category}
        </span>
      </span>
    </>
  );
}

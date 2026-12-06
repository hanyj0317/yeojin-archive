import type { Project } from "@/types/project";

/**
 * 서비스 규모·이용 지표. 숫자를 크게, 설명을 작게 나란히 보여준다. 데이터가 없으면 그리지 않는다.
 */
export function ProjectMetrics({ metrics, className = "" }: { metrics: Project["metrics"]; className?: string }) {
  if (!metrics || metrics.items.length === 0) return null;

  return (
    <section aria-labelledby="project-metrics-title" className={className}>
      <h2 id="project-metrics-title" className="flex items-center gap-2 text-small text-muted">
        <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
        {metrics.title}
      </h2>
      <dl className="mt-3 grid max-w-2xl grid-cols-1 gap-4 border-y border-line py-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
        {metrics.items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse sm:px-5 sm:first:pl-0">
            <dt className="mt-1 text-small text-muted break-keep">{item.label}</dt>
            <dd className="text-[1.5rem] leading-tight font-semibold tracking-tight whitespace-nowrap text-ink tabular-nums">{item.value}</dd>
          </div>
        ))}
      </dl>
      {metrics.note && <p className="mt-2 text-small text-muted">{metrics.note}</p>}
    </section>
  );
}

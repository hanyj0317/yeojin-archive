import type { Project } from "@/types/project";
import { DetailSection } from "./DetailSection";

/**
 * 연구. 제목·요약 → 진행 단계(번호) → 결과 표 → 분석 목록 순서이며, 없는 항목은 그리지 않는다.
 */
export function ResearchSection({ project }: { project: Project }) {
  const research = project.research;
  if (!research) return null;

  return (
    <DetailSection id="research" title="연구">
      <div className="flex flex-col gap-10 break-keep">
        <div>
          <h3 className="text-lead leading-8 font-semibold tracking-tight">{research.title}</h3>
          <p className="mt-2 leading-7 text-muted">{research.summary}</p>
        </div>

        <ol className="flex flex-col gap-6">
          {research.steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-4">
              <span
                aria-hidden
                className="flex size-8 items-center justify-center rounded-full bg-cobalt-soft text-small font-semibold text-cobalt"
              >
                {index + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="font-semibold leading-7">{step.title}</p>
                {Array.isArray(step.description) ? (
                  <ul className="mt-1 flex flex-col gap-1">
                    {step.description.map((line) => (
                      <li key={line} className="relative pl-4 leading-7 text-ink/80">
                        <span aria-hidden className="absolute top-[0.8em] left-0 size-1.5 rounded-full bg-line" />
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 leading-7 text-ink/80">{step.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>

        {research.results && (
          <figure>
            <div className="overflow-x-auto rounded-xl bg-surface ring-1 ring-line">
              <table className="w-full min-w-[32rem] text-left text-small">
                <caption className="sr-only">{research.results.caption}</caption>
                <thead className="bg-paper text-muted">
                  <tr>
                    {research.results.columns.map((column) => (
                      <th key={column} scope="col" className="px-4 py-3 font-medium whitespace-nowrap">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {research.results.rows.map((row, rowIndex, rows) => {
                    // 첫 열이 바로 위 행과 같으면 한 칸으로 합친다 (예: 같은 데이터셋의 에포크별 결과).
                    const isGroupStart = rowIndex === 0 || rows[rowIndex - 1][0] !== row[0];
                    let span = 1;
                    while (isGroupStart && rows[rowIndex + span]?.[0] === row[0]) span += 1;

                    return (
                      <tr key={row.join("|")} className={isGroupStart ? "border-t border-line" : ""}>
                        {isGroupStart && (
                          <th scope="rowgroup" rowSpan={span} className="px-4 py-2.5 align-top font-semibold whitespace-nowrap">
                            {row[0]}
                          </th>
                        )}
                        {row.slice(1).map((cell, index) => (
                          <td key={index} className="px-4 py-2.5 tabular-nums">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <figcaption className="mt-2 text-small text-muted">
              {research.results.caption}
              {research.results.note && <span className="block">{research.results.note}</span>}
            </figcaption>
          </figure>
        )}

        {research.lists?.map((list) => (
          <div key={list.label}>
            <p className="mb-2 text-small font-semibold text-cobalt">{list.label}</p>
            <ul className="flex flex-col gap-1.5">
              {list.items.map((item) => (
                <li key={item} className="relative pl-4 leading-7">
                  <span aria-hidden className="absolute top-[0.8em] left-0 size-1.5 rounded-full bg-line" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </DetailSection>
  );
}

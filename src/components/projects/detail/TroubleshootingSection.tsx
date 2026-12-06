import type { ReactNode } from "react";
import type { Project } from "@/types/project";
import { DetailSection } from "./DetailSection";

type TextOrList = string | string[];

/**
 * 트러블슈팅. 문제 → 원인 → 해결 → 결과 순서로 보여준다.
 * 원인·결과처럼 자료에 없는 단계는 그리지 않고, 데이터가 없으면 섹션 자체를 그리지 않는다.
 */
export function TroubleshootingSection({ project }: { project: Project }) {
  const items = project.troubleshooting ?? [];
  if (items.length === 0) return null;

  return (
    <DetailSection id="troubleshooting" title="트러블슈팅">
      <ol className="flex flex-col gap-8">
        {items.map((item, index) => (
          <li
            key={item.title ?? index}
            className="rounded-xl bg-surface p-5 shadow-[0_1px_0_rgb(14_26_51/0.04),0_10px_24px_-16px_rgb(20_54_158/0.3)] ring-1 ring-line/70 sm:p-6"
          >
            {item.title && (
              <h3 className="mb-5 border-b-2 border-cobalt/30 pb-2 text-lead font-semibold tracking-tight break-keep">
                {item.title}
              </h3>
            )}
            <dl className="grid gap-5 break-keep">
              <Step label="문제" tone="text-pen-red" content={item.problem} />
              {item.cause && <Step label="원인" tone="text-ink/70" content={item.cause} />}
              <Step label="해결" tone="text-cobalt" content={item.solution} />
              {item.result && <Step label="결과" tone="text-ink" content={item.result} />}
            </dl>
          </li>
        ))}
      </ol>
    </DetailSection>
  );
}

function Step({ label, tone, content }: { label: string; tone: string; content: TextOrList }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[3.5rem_1fr] sm:gap-4">
      <dt className={`text-small leading-7 font-semibold ${tone}`}>{label}</dt>
      <dd className="leading-7">
        {Array.isArray(content) ? (
          <ul className="flex flex-col gap-1.5">
            {content.map((line) => (
              <li key={line} className="relative pl-4">
                <span aria-hidden className="absolute top-[0.8em] left-0 size-1.5 rounded-full bg-line" />
                <RichText text={line} />
              </li>
            ))}
          </ul>
        ) : (
          <RichText text={content} />
        )}
      </dd>
    </div>
  );
}

/** `백틱`으로 감싼 부분을 코드 글꼴로 바꾼다. */
function RichText({ text }: { text: string }): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={i}
        className="rounded bg-cobalt-soft px-1.5 py-0.5 font-mono text-[0.85em] text-cobalt-deep"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

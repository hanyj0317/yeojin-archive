import Image from "next/image";
import type { Project } from "@/types/project";
import { DetailSection } from "./DetailSection";

interface ChecklistItem {
  title: string;
  /** 문장 하나, 또는 여러 줄(배열)이면 목록으로 보여준다. */
  description?: string | string[];
  image?: string;
}

/** 주요 기능: 서비스가 무엇을 하는지. 데이터가 없으면 그리지 않는다. */
export function FeatureSection({ project }: { project: Project }) {
  return (
    <ChecklistSection id="features" title="주요 기능" items={project.features} projectTitle={project.title} />
  );
}

/** 구현 내용: 내가 직접 구현한 것. 데이터가 없으면 그리지 않는다. */
export function ContributionSection({ project }: { project: Project }) {
  return (
    <ChecklistSection
      id="contributions"
      title="구현 내용"
      items={project.contributions ?? []}
      projectTitle={project.title}
    />
  );
}

/**
 * 펜으로 체크한 목록. 설명이 있는 항목은 제목을 굵게 + 설명, 없으면 문장 하나로 보여준다.
 */
function ChecklistSection({
  id,
  title,
  items,
  projectTitle,
}: {
  id: string;
  title: string;
  items: ChecklistItem[];
  projectTitle: string;
}) {
  if (items.length === 0) return null;

  return (
    <DetailSection id={id} title={title}>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.title} className="grid grid-cols-[1.75rem_1fr] gap-2">
            <PenCheck />
            <div className="break-keep">
              {item.description ? (
                <>
                  <p className="font-semibold">{item.title}</p>
                  {Array.isArray(item.description) ? (
                    <ul className="mt-1 flex flex-col gap-1 text-muted">
                      {item.description.map((line) => (
                        <li key={line} className="relative pl-4">
                          <span aria-hidden className="absolute top-[0.7em] left-0 size-1.5 rounded-full bg-line" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-muted">{item.description}</p>
                  )}
                </>
              ) : (
                <p>{item.title}</p>
              )}
              {item.image && (
                <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-line">
                  <Image
                    src={item.image}
                    alt={`${projectTitle} ${item.title} 화면`}
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}

/** 손으로 그린 듯한 체크 표시 */
function PenCheck() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="mt-1 size-5 text-cobalt"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 13.5c2 1.4 3.6 3 4.6 4.8C11 12.6 15 7.8 20.5 4.5" />
    </svg>
  );
}

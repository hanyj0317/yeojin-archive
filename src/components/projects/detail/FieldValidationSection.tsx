import type { Project } from "@/types/project";
import { getImageSize } from "@/lib/image-size";
import { ZoomableImages, type ZoomableImage } from "@/components/ui/ZoomableImages";
import { DetailSection } from "./DetailSection";

/**
 * 현장 검증. 방문 순서대로 세로 타임라인에 놓는다.
 * 각 방문은 요약 → 사용자 반응 → 목록 → 개선 전후 화면 순서이며, 없는 항목은 그리지 않는다.
 */
export function FieldValidationSection({ project }: { project: Project }) {
  const visits = project.fieldValidation ?? [];
  if (visits.length === 0) return null;

  return (
    <DetailSection id="field-validation" title="현장 검증">
      <ol className="relative flex flex-col gap-12">
        {/* 방문을 잇는 세로선 */}
        <span aria-hidden className="absolute top-2 bottom-2 left-[0.9375rem] w-px bg-line" />
        {visits.map((visit, index) => (
          <li key={visit.title} className="relative grid grid-cols-[2rem_1fr] gap-4">
            <span
              aria-hidden
              className="relative z-10 flex size-8 items-center justify-center rounded-full bg-cobalt text-small font-semibold text-white"
            >
              {index + 1}
            </span>

            <div className="flex min-w-0 flex-col gap-5 break-keep">
              <div>
                <h3 className="text-lead leading-8 font-semibold tracking-tight">{visit.title}</h3>
                <p className="mt-1 text-muted">{visit.summary}</p>
              </div>

              {visit.quotes && visit.quotes.length > 0 && (
                <div>
                  <p className="mb-2 text-small font-semibold text-cobalt">사용자 반응</p>
                  <ul className="flex flex-col gap-2">
                    {visit.quotes.map((quote) => (
                      <li key={quote}>
                        <blockquote className="border-l-2 border-sky pl-3 leading-7 text-ink/80">
                          “{quote}”
                        </blockquote>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {visit.lists?.map((list) => (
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

              {visit.comparisons?.map((comparison) => {
                const images = [
                  { src: comparison.before, label: "개선 전" },
                  { src: comparison.after, label: "개선 후" },
                ].flatMap(({ src, label }): ZoomableImage[] => {
                  const size = getImageSize(src);
                  return size ? [{ src, label, alt: `${comparison.title} ${label} 화면`, ...size }] : [];
                });
                if (images.length < 2) return null;

                return (
                  <div key={comparison.title}>
                    <p className="mb-3 text-small font-semibold text-cobalt">{comparison.title}</p>
                    <ZoomableImages
                      images={images}
                      className="grid max-w-md grid-cols-2 gap-4"
                      sizes="(min-width: 640px) 220px, 45vw"
                    />
                  </div>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
    </DetailSection>
  );
}

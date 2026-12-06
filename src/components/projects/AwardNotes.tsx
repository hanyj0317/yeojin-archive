import type { Project } from "@/types/project";
import { HandNote } from "@/components/ui/HandNote";

/**
 * 수상 내역을 빨간 펜 손글씨로 적는다. 마지막 줄에만 화살표를 붙인다.
 * 손글씨는 장식(aria-hidden)이라 스크린리더용 정식 명칭을 따로 둔다.
 */
export function AwardNotes({
  awards,
  className = "",
}: {
  awards: Project["awards"];
  className?: string;
}) {
  if (!awards || awards.length === 0) return null;

  return (
    <ul aria-label="수상 내역" className={`flex flex-col gap-1 ${className}`}>
      {awards.map((award, index) => {
        const isLast = index === awards.length - 1;
        return (
          <li key={award.name}>
            <HandNote
              arrow={isLast ? "down-left" : "none"}
              // 화살표(44px + 간격) 없는 줄도 글자 시작 위치를 맞춘다
              className={isLast ? "" : "pl-12"}
            >
              {award.short ?? award.name}
            </HandNote>
            <span className="sr-only">{award.name}</span>
          </li>
        );
      })}
    </ul>
  );
}

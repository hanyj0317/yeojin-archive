import type { ReactNode } from "react";

type ArrowDirection = "up-left" | "up-right" | "down-left" | "none";

interface HandNoteProps {
  children: ReactNode;
  arrow?: ArrowDirection;
  className?: string;
}

/**
 * 빨간 펜으로 쓴 듯한 손글씨 메모. 장식용이므로 보조기기에는 노출하지 않는다.
 * (빨간 펜 = 표시·강조. 카테고리 필터의 동그라미와 같은 펜)
 */
export function HandNote({ children, arrow = "none", className = "" }: HandNoteProps) {
  const arrowFirst = arrow === "up-left" || arrow === "down-left";

  return (
    <span
      aria-hidden
      className={`pointer-events-none inline-flex items-center gap-1 font-hand text-[1.6rem] leading-none text-pen-red select-none ${className}`}
    >
      {arrowFirst && <Doodle direction={arrow} />}
      <span className="-rotate-2">{children}</span>
      {!arrowFirst && arrow !== "none" && <Doodle direction={arrow} />}
    </span>
  );
}

function Doodle({ direction }: { direction: Exclude<ArrowDirection, "none"> }) {
  const flip = {
    "up-left": "",
    "up-right": "-scale-x-100",
    "down-left": "-scale-y-100",
  }[direction];

  return (
    <svg
      viewBox="0 0 48 40"
      className={`h-9 w-11 shrink-0 ${flip}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M44 34C34 34 20 30 10 8" />
      <path d="M4 16 9 6l11 5" />
    </svg>
  );
}

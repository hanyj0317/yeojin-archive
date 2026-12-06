"use client";

export interface CategoryOption {
  value: string;
  label: string;
  count: number;
}

interface CategoryFilterProps {
  options: CategoryOption[];
  selected: string;
  onChange: (value: string) => void;
}

export function CategoryFilter({ options, selected, onChange }: CategoryFilterProps) {
  return (
    <div role="group" aria-label="카테고리로 필터링" className="flex flex-wrap gap-x-2 gap-y-3">
      {options.map((option) => {
        const isSelected = option.value === selected;
        const isEmpty = option.count === 0;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            disabled={isEmpty}
            onClick={() => onChange(option.value)}
            className={`relative inline-flex items-baseline gap-1.5 px-4 py-2 text-body transition-[color,transform] duration-300 ease-[var(--ease-spring)] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 ${
              isSelected ? "font-semibold text-ink" : "text-muted enabled:hover:text-ink"
            }`}
          >
            {/* 선택되면 빨간 펜으로 동그라미를 그린다. 선택될 때마다 새로 마운트되어 다시 그려진다. */}
            {isSelected && <PenCircle />}
            {option.label}
            <span className="text-caption font-normal text-muted tabular-nums">
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function PenCircle() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-1 -left-1 h-[calc(100%+0.5rem)] w-[calc(100%+0.5rem)] -rotate-2 overflow-visible text-pen-red"
    >
      {/* 시작과 끝이 살짝 겹치는 손으로 그린 타원 */}
      <path
        d="M80 7C93 9 99 15 97 23C95 32 72 37 47 36C21 35 3 29 4 19C5 9 27 3 53 3C68 3 82 6 90 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className="animate-draw [stroke-dasharray:1]"
      />
    </svg>
  );
}

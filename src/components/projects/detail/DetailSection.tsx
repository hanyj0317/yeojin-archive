import type { ReactNode } from "react";

/** 상세 페이지 본문 섹션 공통 틀 (제목 + 내용). */
export function DetailSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <h2 id={`${id}-title`} className="mb-6 text-title font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

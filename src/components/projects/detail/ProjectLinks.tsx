import type { Project } from "@/types/project";

/**
 * GitHub·데모·기타 링크. 값이 있는 링크만 표시하고, 하나도 없으면 아무것도 그리지 않는다.
 * 모두 새 탭으로 열리며 rel="noopener noreferrer"를 붙인다.
 */
export function ProjectLinks({
  links,
  title,
  className = "",
}: {
  links: Project["links"];
  title: string;
  className?: string;
}) {
  const items = [
    links.github && { href: links.github, label: "GitHub 저장소", primary: true },
    links.demo && { href: links.demo, label: "서비스 바로가기", primary: !links.github },
    ...(links.etc ?? []).map((item, index) =>
      typeof item === "string"
        ? {
            href: item,
            label: links.etc!.length > 1 ? `관련 자료 ${index + 1}` : "관련 자료",
            primary: false,
          }
        : { href: item.href, label: item.label, primary: false },
    ),
  ].filter(Boolean) as { href: string; label: string; primary: boolean }[];

  if (items.length === 0) return null;

  return (
    <ul aria-label={`${title} 관련 링크`} className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-small font-medium transition-[transform,background-color,color] duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 active:scale-[0.97] ${
              item.primary
                ? "bg-ink text-white hover:bg-cobalt"
                : "bg-surface text-ink ring-1 ring-line hover:text-cobalt"
            }`}
          >
            {item.label}
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h7v7M13 3 4 12" />
            </svg>
            <span className="sr-only">(새 탭에서 열림)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

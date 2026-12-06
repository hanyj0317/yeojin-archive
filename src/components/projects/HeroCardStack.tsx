import Link from "next/link";
import type { Project } from "@/types/project";
import { ProjectThumbnail, type ThumbnailTone } from "./ProjectThumbnail";

/**
 * 최근 프로젝트를 테이프로 붙인 인덱스 카드처럼 겹쳐 보여준다.
 * 마우스를 올리거나 키보드로 포커스하면 카드가 부채꼴로 펼쳐진다. (동작 줄이기를 켜면 펼치지 않는다)
 * 배열의 첫 번째 프로젝트가 맨 위에 놓인다.
 */

// 아래(뒤) 카드부터 위(앞) 카드 순서
const layers: { rest: string; fanned: string; tone: ThumbnailTone; delay: string; tape: string }[] = [
  {
    rest: "rotate-[7deg] translate-x-6 -translate-y-3",
    fanned: "motion-safe:group-hover:rotate-[12deg] motion-safe:group-hover:translate-x-14 motion-safe:group-hover:-translate-y-8 motion-safe:group-focus-within:rotate-[12deg] motion-safe:group-focus-within:translate-x-14 motion-safe:group-focus-within:-translate-y-8",
    tone: "sky",
    delay: "[animation-delay:120ms]",
    tape: "right-6 rotate-6",
  },
  {
    rest: "-rotate-[5deg] -translate-x-4 translate-y-1",
    fanned: "motion-safe:group-hover:-rotate-[10deg] motion-safe:group-hover:-translate-x-16 motion-safe:group-hover:translate-y-2 motion-safe:group-focus-within:-rotate-[10deg] motion-safe:group-focus-within:-translate-x-16 motion-safe:group-focus-within:translate-y-2",
    tone: "soft",
    delay: "[animation-delay:260ms]",
    tape: "left-5 -rotate-[8deg]",
  },
  {
    rest: "rotate-[-1deg]",
    fanned: "motion-safe:group-hover:rotate-[1deg] motion-safe:group-hover:translate-y-6 motion-safe:group-focus-within:rotate-[1deg] motion-safe:group-focus-within:translate-y-6",
    tone: "cobalt",
    delay: "[animation-delay:400ms]",
    tape: "left-1/2 -translate-x-1/2 -rotate-3",
  },
];

export function HeroCardStack({ projects }: { projects: Project[] }) {
  const stack = projects.slice(0, layers.length);
  if (stack.length === 0) return null;

  return (
    <div className="relative mx-auto w-full max-w-[19rem] pt-8 pb-10 sm:max-w-[26rem] lg:mx-0 lg:ml-auto">
      <ul aria-label="최근 프로젝트" className="group relative aspect-[16/10]">
        {/* DOM(탭) 순서는 맨 위 카드부터, 겹침 순서는 z-index로 맞춘다. */}
        {stack.map((project, index) => {
          const layer = layers[layers.length - 1 - index];
          return (
            <li
              key={project.id}
              style={{ zIndex: stack.length - index }}
              className={`absolute inset-0 transition-transform duration-500 ease-[var(--ease-spring)] ${layer.rest} ${layer.fanned}`}
            >
              <div className={`h-full animate-deal ${layer.delay}`}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="block h-full rounded-2xl shadow-[0_1px_0_rgb(14_26_51/0.04),0_12px_32px_-12px_rgb(20_54_158/0.35)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-1"
                >
                  <span className="sr-only">{project.title} 자세히 보기</span>
                  <ProjectThumbnail
                    project={project}
                    tone={layer.tone}
                    sizes="448px"
                    eager
                  />
                </Link>
                <span
                  aria-hidden
                  className={`absolute -top-3 h-6 w-20 rounded-[2px] bg-tape/90 shadow-[0_1px_2px_rgb(14_26_51/0.08)] ${layer.tape}`}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-28 sm:px-8">
      <p className="font-hand text-[2rem] leading-none -rotate-2 text-pen-red">404</p>
      <h1 className="text-display font-semibold tracking-tight text-cobalt">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="max-w-xl text-lead text-muted">
        주소가 바뀌었거나 없는 프로젝트입니다. 전체 프로젝트 목록에서 다시 찾아보세요.
      </p>
      <Link
        href="/#projects"
        className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-small font-medium text-white transition-[transform,background-color] duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:bg-cobalt active:scale-[0.97]"
      >
        전체 프로젝트 보기
      </Link>
    </div>
  );
}

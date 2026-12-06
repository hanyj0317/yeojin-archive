import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-small text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>{site.owner ? `© ${site.owner}` : site.name}</p>
        {site.github && (
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-1.5 transition-colors hover:text-cobalt focus-visible:text-cobalt"
          >
            GitHub
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
            <span className="sr-only">(새 탭에서 열림)</span>
          </a>
        )}
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

const navItems = [
  { href: "/#projects", label: "Projects" },
  { href: "/#timeline", label: "Timeline" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="주요 메뉴"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link href="/" className="flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold tracking-tight whitespace-nowrap sm:gap-2.5 sm:text-base">
          <Image src="/images/brand/logo.png" alt="" width={24} height={24} priority />
          {site.name}
        </Link>
        <ul className="flex items-center text-[0.875rem] sm:gap-2 sm:text-small">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-md px-1.5 py-1.5 text-muted sm:px-2.5 transition-colors hover:text-cobalt"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

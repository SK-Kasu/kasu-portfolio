import Link from "next/link";

interface NavbarProps {
  brandMark: string;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
] as const;

export function Navbar({ brandMark }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-surface/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          aria-label="Suleiman Onyango — Home"
          className="font-serif text-2xl font-bold tracking-tight text-navy transition-colors hover:text-royal"
        >
          {brandMark}
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 sm:gap-8">
          <ul className="flex items-center gap-5 sm:gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-slate-body transition-colors hover:text-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-royal"
          >
            <span>Contact</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
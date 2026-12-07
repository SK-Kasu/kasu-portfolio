import Link from "next/link";

interface NavbarProps {
  brandMark: string;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
] as const;

export function Navbar({ brandMark }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          aria-label="Suleiman Onyango — Home"
          className="font-serif text-2xl font-bold tracking-tight text-ink transition-colors hover:text-gold"
        >
          {brandMark}
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 sm:gap-8">
          <ul className="flex items-center gap-5 sm:gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-gold-hover"
          >
            <span>Contact</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
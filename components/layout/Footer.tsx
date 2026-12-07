import Link from "next/link";
import type { Profile } from "@/types/portfolio";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-surface py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            href="/"
            className="font-serif text-xl font-bold tracking-tight text-navy"
          >
            {profile.brandMark}
          </Link>
          <p className="text-sm text-slate-body">
            {profile.name} ({profile.displayName}) — {profile.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer social and contact links"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-body"
        >
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-navy"
          >
            Email
          </a>
          {profile.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-navy"
            >
              {social.platform}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
import Link from "next/link";
import type { Profile } from "@/types/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcon";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-line bg-canvas py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            href="/"
            className="font-serif text-xl font-bold tracking-tight text-ink transition-colors hover:text-gold"
          >
            {profile.brandMark}
          </Link>
          <p className="text-sm text-muted">
            {profile.name} ({profile.displayName}) — {profile.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer social and contact links"
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href={`mailto:${profile.email}`}
            className="mr-2 text-sm font-medium text-muted transition-colors hover:text-gold"
          >
            Email
          </a>

          {profile.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.platform}
              title={social.platform}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-gold hover:text-gold"
            >
              <SocialIcon platform={social.platform} className="h-4 w-4" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
import Link from "next/link";
import { waitlistHref } from "@/lib/site";

type SiteHeaderProps = {
  current?: "home" | "say-grace" | "membership" | "story" | "salons";
};

export function SiteHeader({ current = "home" }: SiteHeaderProps) {
  const onHome = current === "home";

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <span className="brand-name">Deeply Well Daughters, LLC</span>
          <span className="brand-place">presents Say Grace and Summer Salons</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/say-grace" aria-current={current === "say-grace" ? "page" : undefined}>
            Say Grace
          </Link>
          <Link href="/membership" aria-current={current === "membership" ? "page" : undefined}>
            Membership
          </Link>
          <Link href="/risa-story" aria-current={current === "story" ? "page" : undefined}>
            Risa&apos;s Story
          </Link>
          <Link href="/summer-salons" aria-current={current === "salons" ? "page" : undefined}>
            Summer Salons
          </Link>
          <Link className="btn btn-small" href={waitlistHref(onHome)}>
            Join the Waitlist
          </Link>
        </nav>
      </div>
    </header>
  );
}

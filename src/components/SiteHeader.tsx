import Link from "next/link";

type SiteHeaderProps = {
  current?: "home" | "garden";
};

export function SiteHeader({ current = "home" }: SiteHeaderProps) {
  const onHome = current === "home";
  const sayGraceHref = onHome ? "#say-grace" : "/#say-grace";
  const howItWorksHref = onHome ? "#how-it-works" : "/#how-it-works";
  const waitlistHref = onHome ? "#waitlist" : "/#waitlist";

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <span className="brand-name">Deeply Well Daughters, LLC</span>
          <span className="brand-place">presents Say Grace and Abigail&apos;s Garden</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href={sayGraceHref} aria-current={onHome ? "page" : undefined}>
            Say Grace
          </Link>
          <Link
            href="/abigails-garden"
            aria-current={current === "garden" ? "page" : undefined}
          >
            Abigail&apos;s Garden — Coming This Summer
          </Link>
          <Link href={howItWorksHref}>How It Works</Link>
          <Link className="btn btn-small" href={waitlistHref}>
            Save Your Seat
          </Link>
        </nav>
      </div>
    </header>
  );
}

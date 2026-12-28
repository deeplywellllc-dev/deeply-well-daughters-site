import Link from "next/link";

type SiteHeaderProps = {
  current?: "home" | "garden";
};

export function SiteHeader({ current = "home" }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <span className="brand-name">Deeply Well Daughters, LLC</span>
          <span className="brand-place">presents Say Grace and Abigail&apos;s Garden</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/#say-grace">Say Grace</Link>
          <Link
            href="/abigails-garden"
            aria-current={current === "garden" ? "page" : undefined}
          >
            Abigail&apos;s Garden
          </Link>
          <Link href="/#heart">Our Heart</Link>
          <Link className="btn btn-small" href="/#waitlist">
            Save Your Seat
          </Link>
        </nav>
      </div>
    </header>
  );
}

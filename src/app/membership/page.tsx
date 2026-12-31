import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const TITLE = "Membership · Deeply Well Daughters, LLC";
const DESCRIPTION =
  "Founding Member and Table Member details for Deeply Well Daughters, LLC. Joining the Say Grace waitlist makes you a Founding Member.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/membership" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/membership",
  },
};

export default function MembershipPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="membership" />

      <main id="main">
        <section className="section salon-page">
          <div className="wrap">
            <div className="salon-copy">
              <p className="eyebrow">Deeply Well Daughters, LLC</p>
              <h1>Membership</h1>
              <p>A community for women across generations. Members are called Daughters.</p>

              <div className="member-card">
                <h2>Founding Member</h2>
                <p>Currently at no cost. Joining the waitlist makes you a Founding Member.</p>
              </div>

              <div className="member-card">
                <h2>Table Member</h2>
                <p>$147 per dinner, all-inclusive (tax and gratuity included).</p>
                <p>Includes dinner, a complimentary beverage upon arrival, and a handcrafted keepsake.</p>
              </div>

              <div className="hero-actions">
                <Link className="btn" href="/#waitlist">Join the Waitlist</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

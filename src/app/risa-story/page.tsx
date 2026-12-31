import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const TITLE = "Risa's Story · Deeply Well Daughters, LLC";
const DESCRIPTION =
  "Risa R. Murray, MBA, Founder and CEO of Deeply Well Daughters, LLC, in Charlotte, North Carolina.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/risa-story" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/risa-story",
  },
};

export default function RisaStoryPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="story" />

      <main id="main">
        <section className="section salon-page">
          <div className="wrap">
            <div className="salon-copy">
              <p className="eyebrow">Deeply Well Daughters, LLC</p>
              <h1>Risa&apos;s Story</h1>
              <p>
                Your host is Risa R. Murray, MBA, Founder and CEO of Deeply Well Daughters, LLC, in Charlotte, North
                Carolina.
              </p>
              <p>
                Some of the most wonderful friendships in my life have been with women older and younger than me, often
                in the most unexpected places.
              </p>
              <p>
                It started around a conference room table with Brandi, Joy, and an order from our favorite Ethiopian
                restaurant. Brandi was building a brilliant nonprofit, Joy was building a beautiful blended family, and
                I was rebuilding my life.
              </p>
              <p>
                Years later, conversations with Rebecca and Audrey on &quot;the front porch&quot; inspired me to set this
                table.
              </p>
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

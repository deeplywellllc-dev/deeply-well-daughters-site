import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const TITLE = "Say Grace | A Long Table Dinner | Charlotte";
const DESCRIPTION =
  "Say Grace | A Long Table Dinner is the signature dinner of Deeply Well Daughters, LLC, bringing women of all ages together in Charlotte for delicious conversation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/say-grace" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/say-grace",
  },
};

export default function SayGracePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="say-grace" />

      <main id="main">
        <section className="section salon-page">
          <div className="wrap">
            <div className="salon-copy">
              <p className="eyebrow">Charlotte · March 2027</p>
              <h1>Say Grace | A Long Table Dinner</h1>
              <p>
                Say Grace | A Long Table Dinner is our signature dinner, bringing women of all ages together for
                delicious conversation.
              </p>
              <p>The first dinner is Saturday, March 6, 2027.</p>
              <p>
                The most delicious conversation of your life might be across from a woman twice your age. Or half of it.
              </p>
              <p>
                But we&apos;re rarely at the same table.
                <br />
                So I&apos;m setting one.
              </p>
              <p>
                One long table hosted for women at unique ages and stages of life. And a question you lean over the
                beautiful place setting to answer.
              </p>
              <p>Nothing to prove. Plenty to share. Room to breathe.</p>
              <p>No name tags. No elevator pitch. No stage.</p>
              <p>
                Tap the button to leave your name and email. You don&apos;t need an invitation to join the waitlist.
              </p>
              <p>Watch your inbox. We&apos;ll write when a seat at the table is ready.</p>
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

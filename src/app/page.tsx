import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";

const HOME_DESCRIPTION =
  "Delicious conversation around one long table in Charlotte. Say Grace — A Dinner Invitation, presented by Deeply Well Daughters, LLC.";

export const metadata: Metadata = {
  description: HOME_DESCRIPTION,
};

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="home" />

      <main id="main">
        <section className="hero" id="say-grace">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Deeply Well Daughters, LLC presents: Say Grace and Gathering Graces</p>
              <h1>Say Grace — A Dinner Invitation</h1>
              <div className="hero-body">
                <p>
                  Delicious conversation at a place you&apos;ve been wanting to try. One long table
                  hosted for women at unique ages and stages of life. A question you lean over the
                  beautiful place setting to ask. A handcrafted gift and warm hugs to take home.
                </p>
                <p>
                  You know those evenings when the company is so good, nobody&apos;s in a hurry to
                  leave?
                </p>
              </div>
              <p className="hand hero-hand"><strong>We Saved You a Seat.</strong></p>
              <div className="hero-actions">
                <a className="btn" href="#waitlist">Save Your Seat</a>
              </div>
              <p className="fine hero-fine">Join the waitlist for Charlotte. No payment is taken here.</p>
            </div>
            <figure className="hero-figure hero-table">
              <Image
                src="/images/say-grace-table.jpg"
                alt="A long table set with plates, glassware, candles, and flowers, with seats waiting along both sides"
                width={864}
                height={1152}
                priority
              />
              <figcaption>Say Grace</figcaption>
            </figure>
          </div>
        </section>

        <section className="section section-linen" id="experience">
          <div className="wrap experience">
            <p>
              If you&apos;ve ever left a mixer promising yourself you&apos;d stay on the couch next time, this
              dinner is for you. At Say Grace, nobody&apos;s pitching and nobody&apos;s working the
              room. Plenty to share. Room to breathe.
            </p>
            <p>
              The evening continues with Gathering Graces, our handcrafted linen-and-gold-foil table
              book. Every purchase helps save a seat for another woman.
            </p>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="wrap how-it-works">
            <h2>How to get your invitation</h2>
            <ol className="steps">
              <li>1. Save Your Seat. Leave your name and email below. You don&apos;t need an invitation to join the waitlist.</li>
              <li>2. Watch your inbox. We&apos;ll write when a seat at the table is ready.</li>
            </ol>
          </div>
        </section>

        <section className="section section-host" id="host">
          <div className="wrap host">
            <p>
              Your host is Risa R. Murray, MBA, Founder and CEO of Deeply Well Daughters, LLC, in
              Charlotte, North Carolina.
            </p>
          </div>
        </section>

        <section className="section section-linen" id="before-you-come">
          <div className="wrap faq">
            <h2>Before you come</h2>
            <dl className="faq-list">
              <div>
                <dt>Where and when are the dinners?</dt>
                <dd>In Charlotte, North Carolina. Our first table dates will go to the waitlist first.</dd>
              </div>
              <div>
                <dt>How much does dinner cost?</dt>
                <dd>No payment is taken when you join the waitlist. Full details and pricing go out with your invitation.</dd>
              </div>
              <div>
                <dt>What if I have dietary needs?</dt>
                <dd>Write to us before dinner and let us know.</dd>
              </div>
              <div>
                <dt>What about Summer Salons?</dt>
                <dd>
                  Summer Salons are seasonal gatherings and reciprocity circles for new educators and aspiring entrepreneurs, coming Summer 2027.{" "}
                  <Link className="text-link" href="/summer-salons">Visit Summer Salons</Link>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="section section-wait" id="waitlist">
          <div className="wrap wait-grid">
            <div>
              <h2>Save Your Seat</h2>
              <p>
                Leave your name for a Say Grace dinner. We&apos;ll write when a seat at the table is
                ready.
              </p>
              <p>
                Write to{" "}
                <a href="mailto:deeplywellllc@gmail.com">deeplywellllc@gmail.com</a>
                {" "}with a question about Say Grace, Gathering Graces, or Summer Salons.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

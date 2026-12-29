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
              <p className="hero-lead">
                The most delicious conversation of your life might be across from a woman twice your age. Or half of it.
              </p>
              <div className="hero-body">
                <p>But we&apos;re rarely at the same table. So I&apos;m setting one.</p>
                <p>
                  One long table hosted for women at unique ages and stages of life. And a question you lean over the
                  beautiful place setting to answer.
                </p>
                <p>Nothing to prove. Plenty to share. Room to breathe.</p>
                <p>No name tags. No elevator pitch. No stage.</p>
              </div>
              <div className="hero-actions">
                <a className="btn" href="#waitlist">Save Your Seat</a>
              </div>
              <div className="hero-invite" id="how-it-works">
                <p>Leave your name and email below. You don&apos;t need an invitation to join the waitlist.</p>
                <p>Watch your inbox. We&apos;ll write when a seat at the table is ready.</p>
              </div>
              <div className="hero-story">
                <h2>We were never meant to figure it out alone.</h2>
                <p>
                  It started around a conference room table with Brandi, Joy, and an order from our favorite Ethiopian
                  restaurant. Brandi was building a brilliant nonprofit, Joy was building a beautiful blended family, and
                  I was rebuilding my life.
                </p>
                <p>Years later, Rebecca and Audrey gave me another chance to share conversations with women in different stages of life.</p>
                <p>Those conversations inspired me to set this table.</p>
                <p>You think other women are too busy? Don&apos;t worry, we&apos;ll do the asking. We set each table by hand, mixing ages and life experiences, so all you have to do is save a seat.</p>
              </div>
              <div className="hero-actions">
                <a className="btn" href="#waitlist">Save a Seat at the table</a>
              </div>
              <div className="hero-story hero-close">
                <h2>Gathering Graces</h2>
                <p>
                  The evening continues with Gathering Graces, our handcrafted linen-and-gold-foil table book, and every
                  purchase helps save a seat for another woman. You&apos;ll go home with a handcrafted gift and warm hugs.
                </p>
                <p className="hand hero-hand">We saved you a seat.</p>
                <p>
                  Your host is Risa R. Murray, MBA, Founder and CEO of Deeply Well Daughters, LLC, in Charlotte, North
                  Carolina.
                </p>
              </div>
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

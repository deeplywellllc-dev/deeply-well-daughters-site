import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="#top">
            <span className="brand-name">Deeply Well Daughters, LLC</span>
            <span className="brand-place">Charlotte, North Carolina</span>
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#garden">Abigail&apos;s Garden</a>
            <a href="#say-grace">Say Grace</a>
            <a href="#heart">Our Heart</a>
            <a className="btn btn-small" href="#waitlist">Save Your Seat</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">DEEPLY WELL DAUGHTERS, LLC</p>
              <h1>A long table. Good company. A feeling that follows you home.</h1>
              <div className="hero-body">
                <p>You know those evenings when the conversation is so good, nobody&apos;s in a hurry to leave?</p>
                <p>We&apos;re making more room for those.</p>
                <p>Women across generations. Conversation worth lingering over.</p>
                <p>A beautifully set place. A little heirloom gift to take home.</p>
              </div>
              <p className="hand hero-hand"><strong>We Saved You a Seat.</strong></p>
              <div className="hero-actions">
                <a className="btn" href="#waitlist">Save Your Seat</a>
                <a className="text-link" href="#garden">Meet Abigail&apos;s Garden</a>
              </div>
            </div>
            <figure className="hero-figure">
              <Image
                src="/images/say-grace-line.jpg"
                alt="Say Grace linen table book, open guestbook spreads, and four floral ceramic stoppers"
                width={1220}
                height={400}
                priority
              />
              <figcaption>Say Grace</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" id="garden">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Abigail&apos;s Garden — The Summer Salon</p>
              <h2>The Summer Salon</h2>
              <p>
                If you&apos;ve ever peeled a sticky name tag off your blouse in the parking lot and
                promised yourself you&apos;re staying home next time, this is for you.
              </p>
              <p>
                At Abigail&apos;s Garden, nobody&apos;s pitching and nobody&apos;s working the
                room—just real food, good conversation, and a table that&apos;s glad you came.
              </p>
              <p>
                And when you get to the parking lot, you&apos;ll be laughing at the group pic someone
                just sent to your phone.
              </p>
              <ul className="lines">
                <li>Nothing to prove. Plenty to share. Room to breathe.</li>
                <li>We Saved You a Seat.</li>
                <li>No name tags. No elevator pitch.</li>
              </ul>
            </div>
            <aside className="note-card">
              <p className="eyebrow">The Invisible Seat</p>
              <h3>A place held with dignity</h3>
              <p>
                Every table quietly makes room for another woman. The Invisible Seat Fund keeps that
                chair open with complete dignity: the seat is already saved, and no one is asked to
                explain why she is there.
              </p>
              <Link className="btn" href="/?interest=garden#waitlist">
                Join the invitation list
              </Link>
            </aside>
          </div>
        </section>

        <section className="section section-linen" id="say-grace">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Say Grace — Dinner by Invitation</p>
              <h2>Say Grace</h2>
              <p>
                A small table of women across ages, hosted at a spot you&apos;ve been wanting to try.
                Bring a girlfriend and stay awhile.
              </p>
              <p>
                The evening continues with the Gathering Graces table book and a little heirloom gift
                to take home.
              </p>
            </div>

            <div className="product-grid">
              <article className="product">
                <Image
                  src="/images/say-grace-book.jpg"
                  alt="Say Grace linen hardcover with a gold botanical medallion and open Gathering and Grace spreads"
                  width={800}
                  height={355}
                />
                <p className="pill">Founding Edition Pre-Order</p>
                <h3>Gathering Graces</h3>
                <p>
                  A linen hardcover gratitude and gathering journal with a gold-foil botanical
                  medallion, organized in four floral chapters: Hibiscus Rose, Marigold, Lavender,
                  and Rose Petal.
                </p>
                <p>
                  Open Gathering &amp; Grace guestbook spreads leave room for the Date, Who&apos;s at
                  the Table, What We Poured, and Blessings &amp; Notes.
                </p>
                <Link className="btn" href="/?interest=book#waitlist">
                  Request the founding edition
                </Link>
              </article>

              <article className="product">
                <Image
                  src="/images/stoppers.jpg"
                  alt="Four hand-painted floral ceramic stoppers: Hibiscus Rose, Marigold, Lavender, and Rose Petal"
                  width={1400}
                  height={1203}
                />
                <p className="pill">Heirloom Gifts</p>
                <h3>A little heirloom gift to take home</h3>
                <p>
                  Hand-painted floral ceramic bottle stoppers, paired with heirloom linen napkins and
                  botanical glass charms, gathered in a keepsake box so the care of the evening can
                  follow you home.
                </p>
                <ul className="flora">
                  <li>Hibiscus Rose</li>
                  <li>Marigold</li>
                  <li>Lavender</li>
                  <li>Rose Petal</li>
                </ul>
                <Link className="btn" href="/?interest=merch#waitlist">
                  Ask for early access
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="heart">
          <div className="wrap heart">
            <p className="eyebrow">Our Heart</p>
            <h2>Hospitality, kept close.</h2>
            <p className="hand heart-hand">Nothing to prove. Plenty to share. Room to breathe.</p>
            <p>
              Deeply Well Daughters, LLC is led by Risa R. Murray, MBA, Founder and CEO, in
              Charlotte, North Carolina. The house keeps two gatherings near: Say Grace dinners by
              invitation, and Abigail&apos;s Garden summer salons. Guests leave with Gathering Graces
              close at hand, and a little heirloom gift to take home.
            </p>
            <p>
              Write to{" "}
              <a href="mailto:deeplywellllc@gmail.com">deeplywellllc@gmail.com</a>
              {" "}with a question about Say Grace or Abigail&apos;s Garden.
            </p>
          </div>
        </section>

        <section className="section section-wait" id="waitlist">
          <div className="wrap wait-grid">
            <div>
              <p className="eyebrow">Invitation and pre-order interest</p>
              <h2>Save Your Seat</h2>
              <p>
                Tell us how you would like to join. Choose Abigail&apos;s Garden, the Gathering
                Graces founding edition, Heirloom Gifts, or more than one.
              </p>
              <p className="hand">We Saved You a Seat.</p>
            </div>
            <Suspense fallback={<div className="wait-form">Save Your Seat</div>}>
              <WaitlistForm />
            </Suspense>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>Deeply Well Daughters, LLC · Charlotte, North Carolina</p>
          <a href="mailto:deeplywellllc@gmail.com">deeplywellllc@gmail.com</a>
        </div>
      </footer>
    </>
  );
}

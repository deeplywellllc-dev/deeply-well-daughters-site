import Image from "next/image";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="home" />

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
                <a className="text-link" href="#say-grace">Say Grace — Dinner by Invitation</a>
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

        <section className="section section-linen" id="say-grace">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Deeply Well Daughters, LLC</p>
              <h2>Say Grace — Dinner by Invitation</h2>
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
                <p className="pill">Gathering Graces</p>
                <h3>The table book</h3>
                <p>
                  A linen hardcover gratitude and gathering journal with a gold-foil botanical
                  medallion, organized in four floral chapters: Hibiscus Rose, Marigold, Lavender,
                  and Rose Petal.
                </p>
                <p>
                  Open Gathering &amp; Grace guestbook spreads leave room for the Date, Who&apos;s at
                  the Table, What We Poured, and Blessings &amp; Notes.
                </p>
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
              <p className="eyebrow">Say Grace — Dinner by Invitation</p>
              <h2>Save Your Seat</h2>
              <p>
                Leave your name for Say Grace — Dinner by Invitation. We will write when a seat at
                the table is ready.
              </p>
              <p className="hand">We Saved You a Seat.</p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

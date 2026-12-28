import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Abigail's Garden — The Summer Salon · Deeply Well Daughters, LLC",
  description:
    "Abigail's Garden — The Summer Salon from Deeply Well Daughters, LLC. Coming this summer in Charlotte, North Carolina.",
};

export default function AbigailsGardenPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="garden" />

      <main id="main">
        <section className="section garden-page" id="garden">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Coming This Summer</p>
              <h1>Abigail&apos;s Garden — The Summer Salon</h1>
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
              <p className="garden-note">Invitations open this summer.</p>
            </div>
            <aside className="note-card">
              <p className="eyebrow">The Invisible Seat</p>
              <h3>A place held with dignity</h3>
              <p>
                Every table quietly makes room for another woman. The Invisible Seat Fund keeps that
                chair open with complete dignity: the seat is already saved, and no one is asked to
                explain why she is there.
              </p>
            </aside>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Summer Salons · Deeply Well Daughters, LLC",
  description:
    "Summer Salons from Deeply Well Daughters, LLC. Coming Summer 2027 in Charlotte, North Carolina. Seasonal intergenerational gatherings for women across generations around one unhurried table.",
};

export default function SummerSalonsPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="salons" />

      <main id="main">
        <section className="section salon-page" id="summer-salons">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Coming Summer 2027</p>
              <h1>Summer Salons</h1>
              <p>
                Summer Salons are seasonal intergenerational gatherings from Deeply Well Daughters,
                LLC, launching in summer 2027.
              </p>
              <p>
                Women across generations gather around one unhurried table for real conversation,
                hospitality, reciprocity, and belonging.
              </p>
              <p>
                If you&apos;ve ever peeled a sticky name tag off your blouse in the parking lot and
                promised yourself you&apos;re staying home next time, this is for you.
              </p>
              <p>
                Nobody&apos;s pitching and nobody&apos;s working the room—just real food, good
                conversation, and a table that&apos;s glad you came.
              </p>
              <p className="salon-note">Coming Summer 2027.</p>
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

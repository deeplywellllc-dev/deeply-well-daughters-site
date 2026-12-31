import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const TITLE = "Summer Salons · Deeply Well Daughters, LLC";
const DESCRIPTION =
  "Seasonal gatherings and reciprocity circles for new educators and aspiring entrepreneurs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/summer-salons" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/summer-salons",
  },
};

export default function SummerSalonsPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader current="salons" />

      <main id="main">
        <section className="section salon-page" id="summer-salons">
          <div className="wrap">
            <div className="salon-copy">
              <p className="eyebrow">Coming Summer 2027</p>
              <h1>Summer Salons</h1>
              <p>
                Seasonal gatherings and reciprocity circles for new educators and aspiring entrepreneurs.
              </p>
              <p>
                Women across generations gather around one unhurried table for delicious conversation,
                hospitality, reciprocity, and belonging.
              </p>
              <p>
                If you&apos;ve ever peeled a sticky name tag off your blouse in the parking lot and
                promised yourself you&apos;re staying home next time, this is for you.
              </p>
              <p>
                Nobody&apos;s pitching and nobody&apos;s working the room—just real food, plenty to
                share, and a table that&apos;s glad you came.
              </p>
              <p className="salon-note">Coming Summer 2027.</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}


import { createFileRoute } from "@tanstack/react-router";

import { PageShell, PageHeading } from "../components/page-shell";
import PackageBooking, { TPackage } from "@/components/PackageBooking";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Travel Packages — Keerthana Travels" },
      {
        name: "description",
        content:
          "Explore travel itineraries across the Nilgiris, Kerala backwaters and South Indian temple towns.",
      },
      {
        property: "og:title",
        content: "Travel Packages — Keerthana Travels",
      },
      {
        property: "og:description",
        content:
          "Explore our curated South Indian travel itineraries and plan your next journey with us.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PackagesPage,
});

const packages: TPackage[] = [
  {
    id: 1,
    name: "Coonoor Highlands",
    duration: "4 days",
    price: 12900,
    includes: ["Estate stay", "Toy train ride", "All transfers"],
  },
  {
    id: 2,
    name: "Kodaikanal in Bloom",
    duration: "6 days",
    price: 18400,
    includes: ["Lake walks", "Guided hikes", "Breakfasts"],
  },
  {
    id: 3,
    name: "Periyar Slow Circuit",
    duration: "5 days",
    price: 16200,
    includes: ["Bamboo rafting", "Forest lodge", "Naturalist"],
  },
  {
    id: 4,
    name: "Munnar, Theni & Back",
    duration: "7 days",
    price: 21750,
    includes: ["Two hill stays", "Spice walk", "All meals"],
  },
  {
    id: 5,
    name: "Backwater Fortnight",
    duration: "12 days",
    price: 48000,
    includes: ["Houseboat night", "Private car", "Flexible route"],
  },
  {
    id: 6,
    name: "Temple Trail South",
    duration: "5 days",
    price: 14600,
    includes: ["Madurai & Rameswaram", "Local guide", "Heritage stays"],
  },
];

function PackagesPage() {
  return (
    <PageShell>
      <PageHeading
        eyebrow="Explore our packages"
        title={
          <>
            Itineraries built to be{" "}
            <span className="italic text-brand">taken slowly.</span>
          </>
        }
        subtitle="Discover thoughtfully planned journeys across South India. Explore our sample itineraries and find a trip that interests you."
      />

      <section className="kt-stagger mt-12 grid gap-5 md:grid-cols-2">
        {packages.map((pack) => (
          <PackageBooking {...pack} key={pack.id} />
        ))}
      </section>

      <section className="kt-rise mt-10 rounded-3xl border border-ink/10 bg-ink/5 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="mt-1 text-accent">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </span>

          <div>
            <h2 className="font-display text-xl text-ink">
              A little something before you book
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              The packages listed here are sample itineraries to help you
              explore what's possible. Final pricing, availability and travel
              arrangements will be confirmed by our team.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              We recommend speaking with us before making a booking. Tell us
              what you have in mind — we may be able to customise your
              itinerary, adjust the arrangements or work out a better price
              for you!
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              If you choose to proceed with the payment option on this website,
              please note that our team will contact you afterwards to discuss
              and confirm your travel arrangements.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}


import { createFileRoute } from "@tanstack/react-router";

import { PageShell, PageHeading } from "../components/page-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Keerthana Travels" },
      {
        name: "description",
        content:
          "Get in touch with Keerthana Tours and Travels through phone, WhatsApp, or email.",
      },
      { property: "og:title", content: "Contact — Keerthana Travels" },
      {
        property: "og:description",
        content: "We would love to hear from you. Get in touch with us.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const phoneNumber = "+918123356779";
const email = "hello@keerthanatravels.in";

function ContactPage() {
  return (
    <PageShell>
      <PageHeading
        eyebrow="Get in touch"
        title={
          <>
            Let's <span className="italic text-brand">talk travel.</span>
          </>
        }
        subtitle="Planning a trip or looking for more information? Reach out to us directly. We would be happy to help."
      />

      <section className="kt-rise mt-12 rounded-3xl bg-ink px-8 py-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-accent">
            Start a conversation
          </p>

          <h2 className="mt-4 font-display text-3xl text-white">
            Your next journey starts here.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Have a destination in mind? Contact us through WhatsApp or give us
            a call. Let's discuss your travel plans.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${phoneNumber.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground transition hover:brightness-95"
            >
              Chat on WhatsApp ↗
            </a>

            <a
              href={`tel:${phoneNumber}`}
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Call us
            </a>
          </div>
        </div>
      </section>

      <section className="kt-stagger mt-8 grid gap-5 md:grid-cols-3">
        <Card title="Email us">
          <a
            href={`mailto:${email}`}
            className="transition hover:text-accent"
          >
            {email}
          </a>
        </Card>

        <Card title="Call or WhatsApp">
          <a
            href={`tel:${phoneNumber}`}
            className="transition hover:text-accent"
          >
            +91 81233 56779
          </a>
        </Card>

        <Card title="Visit the office">
          <a
            href="https://www.google.com/maps/search/?api=1&query=123+Race+Course+Road+Bangalore+Karnataka"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-accent"
          >
            123 Race Course Road
            <br />
            Bangalore, Karnataka ↗
          </a>
        </Card>
      </section>

      <section className="mt-8 rounded-3xl border border-ink/10 p-8 text-center">
        <p className="font-body text-xs uppercase tracking-[0.2em] text-accent">
          Stay connected
        </p>

        <h2 className="mt-3 font-display text-2xl text-ink">
          Follow our journeys
        </h2>

        <p className="mt-2 text-sm text-ink/60">
          Find travel updates, destinations, and more on our social media.
        </p>

        <div className="mt-6 flex justify-center gap-6 text-sm font-medium text-ink">
          {/* Replace # with the agency's actual social media URLs */}
          <a href="instagram.com" className="transition hover:text-accent">
            Instagram ↗
          </a>
          <a href="facebook.com" className="transition hover:text-accent">
            Facebook ↗
          </a>
        </div>
      </section>

      <p className="mt-8 text-center text-xs text-ink/50">
        Office hours: Monday – Saturday, 9:30 AM – 7:00 PM
        <br />
        Sunday: Closed
      </p>
    </PageShell>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="kt-glass rounded-3xl p-6">
      <div className="font-body text-xs uppercase tracking-[0.2em] text-accent">
        {title}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink/65">{children}</p>
    </div>
  );
}

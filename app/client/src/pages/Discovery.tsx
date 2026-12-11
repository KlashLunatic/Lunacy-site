import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { DISCOVERY_TERMS } from "@/lib/site";

const STEPS = [
  {
    title: "Start a Project",
    body: "Tell us which session fits and what you're building.",
  },
  {
    title: "Pre-work",
    body: "A short brief before the session, so the time is spent on direction, not discovery.",
  },
  {
    title: "The session",
    body: "90 minutes, focused on your line.",
  },
  {
    title: "Written output",
    body: "Delivered within 5 business days of the session, yours to keep.",
  },
];

const SESSIONS = [
  {
    name: "Artist Diagnostic",
    price: "$750 CAD",
    body: "Deep-dive across sound, image, and positioning, with a written roadmap.",
  },
  {
    name: "Brand & Web Audit",
    price: "$950 CAD",
    body: "Audit of brand, website, and local search, with written findings and next steps.",
  },
  {
    name: "Activation Concept Sprint",
    price: "$1,500 CAD",
    body: "Working session on concept territory, audience, and format, with a concept brief.",
  },
];

export default function Discovery() {
  return (
    <div className="bg-coal text-bone">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/moon-texture.webp')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-coal/60 via-coal/70 to-coal"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 pb-20 pt-20 text-center sm:px-8 sm:pt-28">
          <p className="font-cinzel text-xs font-semibold tracking-[0.28em] text-gold">
            Discovery Session
          </p>
          <h1 className="mt-6 font-cinzel text-5xl font-medium leading-[1.08] text-bone sm:text-6xl lg:text-7xl text-balance">
            Every engagement starts here.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            Before a package is scoped, we diagnose the world as it stands —
            and you leave with a written direction, whether or not we build
            together.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-8">
        <h2 className="text-center font-cinzel text-4xl font-medium text-bone sm:text-5xl">
          How it works
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
          {STEPS.map((step, index) => (
            <article
              key={step.title}
              className="rounded-2xl border border-white/10 bg-black/40 p-8"
            >
              <p className="font-cinzel text-xs font-semibold tracking-[0.28em] text-gold">
                Step {index + 1}
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-bone">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">
                {step.body}
              </p>
            </article>
          ))}
        </div>

        {/* The three sessions */}
        <h2 className="mt-24 text-center font-cinzel text-4xl font-medium text-bone sm:text-5xl">
          The three sessions
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SESSIONS.map((session) => (
            <article
              key={session.name}
              className="flex flex-col rounded-2xl border border-gold/40 bg-gold/[0.05] p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl font-medium leading-snug text-bone">
                  {session.name}
                </h3>
                <p className="font-cinzel text-base font-semibold tracking-[0.14em] text-gold">
                  {session.price}
                </p>
              </div>
              <p className="mt-3 flex-1 leading-relaxed text-mist">
                {session.body}
              </p>
              <Link
                href={`/contact?starting-point=${encodeURIComponent(`${session.name} — ${session.price}`)}`}
                className="mt-6 inline-flex items-center gap-2 font-cinzel text-sm font-semibold tracking-[0.14em] text-gold transition hover:text-gold-pale"
              >
                Start with the {session.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {/* Approved terms, kept together (LUN-10) */}
        <p className="mx-auto mt-12 max-w-3xl text-center text-lg leading-relaxed text-mist">
          {DISCOVERY_TERMS}
        </p>

        {/* The credit */}
        <div className="mx-auto mt-24 max-w-3xl text-center">
          <h2 className="font-cinzel text-4xl font-medium text-bone sm:text-5xl">
            The credit
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            The full fee is credited toward its package — or toward the
            activation, for the Sprint — for 90 days from the session.
          </p>
        </div>

        {/* If no project follows */}
        <div className="mx-auto mt-16 max-w-3xl text-center">
          <h2 className="font-cinzel text-4xl font-medium text-bone sm:text-5xl">
            If no project follows
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            You keep the written output. The session stands alone, so there
            is no refund, and the credit lapses after 90 days.
          </p>
        </div>

        {/* Booking and payment */}
        <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-white/10 bg-black/40 p-8 text-center">
          <h2 className="font-cinzel text-3xl font-medium text-bone sm:text-4xl">
            Booking and payment
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-mist">
            A 50% deposit books the session, balance on delivery. All prices
            in CAD. Packages are custom scoped after Discovery.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-cinzel text-sm font-semibold tracking-[0.14em] text-coal transition hover:bg-gold-pale"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

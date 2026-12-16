import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  Globe,
  Users,
  Zap,
} from "lucide-react";
import FrameworkTiers from "@/components/FrameworkTiers";
import GiantMoon from "@/components/GiantMoon";
import Reveal from "@/components/Reveal";

const RECT_GOLD =
  "inline-flex items-center justify-center gap-3 border border-gold/70 bg-black/40 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-sm transition duration-200 hover:bg-gold hover:text-black hover:shadow-[0_0_36px_rgba(212,175,55,0.4)]";
const PILL_GOLD =
  "inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-black/55 px-8 py-4 text-base font-medium text-gold backdrop-blur-sm transition duration-200 hover:border-gold hover:bg-gold hover:text-black hover:shadow-[0_0_36px_rgba(212,175,55,0.4)]";
const PILL_GHOST =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-black/55 px-8 py-4 text-base font-medium text-bone backdrop-blur-sm transition duration-200 hover:border-bone/60 hover:bg-white/10";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.42em] text-gold">
      <span aria-hidden="true">✦&nbsp;&nbsp;</span>
      {children}
    </p>
  );
}

/** Radial scrim that keeps copy legible where the giant moon sits behind it. */
function MoonScrim({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background:
          "radial-gradient(ellipse 88% 84% at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.62) 60%, rgba(0,0,0,0.25) 85%, transparent 100%)",
      }}
    />
  );
}

/** Approved homepage entry cards (LUN-10, approved Dec 10, 2026). */
const ENTRY_CARDS = [
  {
    name: "Artist Accelerator",
    body: "Clarify your sound, image and positioning. Start with the Artist Diagnostic: $750 CAD.",
    startingPoint: "Artist Diagnostic — $750 CAD",
  },
  {
    name: "Small Business Web & Brand",
    body: "Identify what your brand and website need next. Start with the Brand & Web Audit: $950 CAD.",
    startingPoint: "Brand & Web Audit — $950 CAD",
  },
  {
    name: "Activations",
    body: "Shape an experience around your audience. Start with the Activation Concept Sprint: $1,500 CAD.",
    startingPoint: "Activation Concept Sprint — $1,500 CAD",
  },
];

const WHAT_WE_DO = [
  {
    n: "01",
    icon: BookOpen,
    title: "A brand story bible",
    sub: "Brand Guidelines",
    body: "One clear document covering your story, characters, and rules — so every future project stays consistent, no matter who's working on it.",
  },
  {
    n: "02",
    icon: Compass,
    title: "Direction that stays consistent",
    sub: "Creative Direction",
    body: "We keep every release, post, and asset pointed at the same story — so nothing you put out ever feels off-brand.",
  },
  {
    n: "03",
    icon: Users,
    title: "One shared playbook",
    sub: "Shared Briefs",
    body: "Every collaborator — designer, musician, editor — works from the same brief. No lost context, no guesswork, no surprises.",
  },
  {
    n: "04",
    icon: Zap,
    title: "Fast turnaround",
    sub: "Rapid Production",
    body: "Music, visuals, and interactive work move quickly. Concepts become finished deliverables in days, not months.",
  },
  {
    n: "05",
    icon: Award,
    title: "Investor and grant-ready",
    sub: "Pitch Decks & Grant Applications",
    body: "Pitch decks and funding applications built with real research behind every claim — the kind that holds up under questions.",
  },
  {
    n: "06",
    icon: Globe,
    title: "Works everywhere you show up",
    sub: "Cross-Platform Branding",
    body: "Brand, music, film, interactive, print — the same story, told consistently everywhere your audience finds you.",
  },
];

export default function HomeLunar() {
  return (
    <div className="relative bg-black text-bone">
      {/* The giant rotating moon — fixed behind everything on this page */}
      <GiantMoon />

      <div className="relative z-10">
        {/* ============ HERO — phase-two mockup direction (Dec 15) ============ */}
        <section className="relative overflow-hidden">
          {/* sculptural portrait with celestial ring, right of frame */}
          <img
            src="/images/hero-portrait.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[74%_center]"
          />
          {/* scrims: black from the left for headline contrast, fade to
              black at the base so the hero melts into the page */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-36 pt-28 sm:px-8 sm:pt-40">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.42em] text-gold">
                <span aria-hidden="true">✦&nbsp;&nbsp;</span>Your Forever Endeavor
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="hero-display mt-8 max-w-3xl text-[clamp(2.6rem,7vw,5.75rem)] font-extrabold uppercase leading-[0.98] text-bone">
                Make your brand a{" "}
                <em className="text-gold-shine italic">world</em> people want
                to enter<span className="text-gold">.</span>
              </h1>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
                Build worlds, not just brands.
              </p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
                Lunacy Media builds brand identities, digital experiences and
                activations for artists and ambitious businesses.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
                <Link
                  href="/discovery"
                  className="inline-flex items-center gap-3 border border-gold/70 bg-black/40 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-sm transition duration-200 hover:bg-gold hover:text-black hover:shadow-[0_0_36px_rgba(212,175,55,0.4)]"
                >
                  Explore Discovery Sessions{" "}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border-b border-gold/60 pb-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-gold transition duration-200 hover:border-gold hover:text-gold-pale"
                >
                  Start a Project
                </Link>
              </div>
            </Reveal>
          </div>

          {/* ============ FEATURED PROJECT — sits on the moon surface ============ */}
          <div className="relative border-t border-white/10 bg-gradient-to-r from-transparent via-black/55 to-transparent">
            <Link
              href="/worlds"
              className="group mx-auto flex max-w-6xl flex-wrap items-baseline justify-center gap-x-6 gap-y-2 px-4 py-6 sm:px-8"
              aria-label="Featured project: The Trisomy — Music, Mythic Autobiography"
            >
              <span className="rounded-full border border-gold/40 px-4 py-1.5 font-cinzel text-xs font-semibold tracking-[0.32em] text-gold transition duration-300 group-hover:border-gold group-hover:shadow-[0_0_24px_rgba(212,175,55,0.35)]">
                Featured Project
              </span>
              <span className="font-accent text-2xl italic text-bone sm:text-3xl">The Trisomy</span>
              <span className="text-sm text-mist">Music&nbsp;&nbsp;/&nbsp;&nbsp;Mythic Autobiography</span>
            </Link>
          </div>
        </section>

        {/* ============ 01 / WHAT WE DO ============ */}
        <section className="relative mx-auto max-w-6xl px-4 py-28 sm:px-8 sm:py-36">
          <MoonScrim />
          <div className="relative">
            <Reveal>
              <Eyebrow>01 / What We Do</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="hero-display mt-8 max-w-4xl text-[clamp(2.2rem,5.5vw,4.25rem)] font-extrabold uppercase leading-[1.02] text-bone">
                We build worlds that move people<span className="text-gold">.</span>
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
                Stop juggling five different agencies. Lunacy handles your strategy,
                sound, visuals, and story as one connected system — so everything
                stays consistent and on-brand.
              </p>
            </Reveal>
          </div>

          <div className="relative mt-20 grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_DO.map((card, i) => (
              <Reveal key={card.n} delay={(i % 3) * 110}>
                <article className="relative h-full border-t border-white/12 pt-8">
                  <card.icon className="h-8 w-8 text-gold" strokeWidth={1.25} aria-hidden="true" />
                  <h3 className="hero-display mt-6 text-lg font-bold uppercase tracking-wide text-bone">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                    {card.sub}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-mist">{card.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============ 02 / THE FRAMEWORK ============ */}
        <section className="relative overflow-hidden border-t border-white/10">
          <div
            className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-28 sm:px-8 sm:py-36">
            <div className="text-center">
              <Reveal>
                <Eyebrow>02 / The Offerings</Eyebrow>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="hero-display mx-auto mt-8 max-w-4xl text-[clamp(2.2rem,5.5vw,4.25rem)] font-extrabold uppercase leading-[1.02] text-bone">
                  Three lines of work,{" "}
                  <em className="text-gold-shine italic">one way in</em>
                </h2>
              </Reveal>
              <Reveal delay={180}>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mist">
                  Artist brands, small-business brands, and live activations —
                  every engagement begins with a Discovery Session,
                  then continues with a Build, Ongoing, or Refresh package.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8">
                  <Link href="/discovery" className={RECT_GOLD}>
                    Explore Discovery Sessions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ENTRY_CARDS.map((card, i) => (
                <Reveal key={card.name} delay={i * 110}>
                  <Link
                    href={`/contact?starting-point=${encodeURIComponent(card.startingPoint)}`}
                    className="card-lift block h-full rounded-2xl border border-gold/30 bg-black/60 p-8 text-left backdrop-blur-sm transition duration-200 hover:border-gold/60"
                  >
                    <h3 className="font-display text-2xl font-medium text-bone">
                      {card.name}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-mist">
                      {card.body}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120}>
              <div className="mt-16">
                <FrameworkTiers />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Stats parked — Kyle asked to omit until fresh numbers are provided. */}

        {/* ============ 03 / OUR UNIVERSE — original IP ============ */}
        <section className="relative border-t border-white/10">
          <MoonScrim />
          <div className="relative mx-auto max-w-6xl px-4 py-28 sm:px-8 sm:py-36">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Reveal>
                  <Eyebrow>03 / Our Universe</Eyebrow>
                </Reveal>
                <Reveal delay={100}>
                  <h2 className="hero-display mt-8 max-w-3xl text-[clamp(2.2rem,5.5vw,4.25rem)] font-extrabold uppercase leading-[1.02] text-bone">
                    Original worlds,{" "}
                    <em className="text-gold-shine italic">in development</em>
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={180}>
                <p className="max-w-sm text-[15px] leading-relaxed text-mist">
                  A collection of original IP, music, experiences, and ideas
                  that expand the Lunacy universe.
                </p>
              </Reveal>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {[
                {
                  name: "Obeah",
                  category: "Graphic Novel",
                  img: "/images/ip-obeah.webp",
                },
                {
                  name: "Tammy",
                  category: "AR / VR Experience",
                  img: "/images/ip-tammy.webp",
                },
                {
                  name: "The Trisomy",
                  category: "Music / Mythic Autobiography",
                  img: "/images/ip-trisomy.webp",
                },
              ].map((card, i) => (
                <Reveal key={card.name} delay={i * 110}>
                  <Link
                    href="/worlds"
                    className="group relative block overflow-hidden border border-white/10"
                    aria-label={`${card.name} — ${card.category}. Explore the Lunacy universe.`}
                  >
                    <img
                      src={card.img}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="aspect-[2/3] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex w-full items-end justify-between gap-4 p-6">
                      <div className="min-w-0">
                        <h3 className="hero-display text-xl font-bold uppercase tracking-wide text-bone">
                          {card.name}
                        </h3>
                        <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                          {card.category}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-gold transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <Reveal delay={160}>
              <div className="mt-12">
                <Link
                  href="/worlds"
                  className="inline-flex items-center gap-2 border-b border-gold/60 pb-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-gold transition duration-200 hover:border-gold hover:text-gold-pale"
                >
                  View all projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ 04 / BEGIN ============ */}
        <section className="relative border-t border-white/10">
          <MoonScrim />
          <div className="relative mx-auto max-w-3xl px-4 py-28 text-center sm:px-8 sm:py-36">
            <Reveal>
              <Eyebrow>04 / Begin</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="hero-display mt-8 text-[clamp(2.2rem,5.5vw,4.25rem)] font-extrabold uppercase leading-[1.02] text-bone">
                Every project starts <em className="text-gold-shine italic">the same way.</em>
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mist">
                A feeling. A question. A vision that refuses to stay quiet. If
                something brought you here — trust it.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/discovery" className={RECT_GOLD}>
                  Explore Discovery Sessions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <p className="mx-auto mt-10 max-w-xl text-[15px] leading-relaxed text-mist">
                Every engagement begins with a Discovery Session — a working session
                that maps your story and your clearest next move. The full fee
                is credited toward your package.
              </p>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}

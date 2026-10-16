/**
 * LogoMarquee — scrolling strip of brands the founder has worked with.
 * Logos sit on white tiles (the supplied files are JPGs with white
 * backgrounds). The track is duplicated for a seamless loop; the second
 * copy is aria-hidden. Pauses on hover; honours reduced-motion.
 */
const LOGOS: { name: string; src: string }[] = [
  { name: "Aveeno", src: "/images/logos/aveeno.jpg" },
  { name: "SHEIN", src: "/images/logos/shein.jpg" },
  { name: "Amazon Music", src: "/images/logos/amazon-music.jpg" },
  { name: "Jelly Belly", src: "/images/logos/jelly-belly.jpg" },
  { name: "Student Price Card", src: "/images/logos/spc.jpg" },
  { name: "Clinique", src: "/images/logos/clinique.png" },
  { name: "Hendrick's Gin", src: "/images/logos/hendricks-gin.jpg" },
];

function LogoRow({ hidden }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-6 pr-6"
      aria-hidden={hidden || undefined}
    >
      {LOGOS.map((logo) => (
        <div
          key={logo.name}
          className="flex h-24 w-52 shrink-0 items-center justify-center rounded-xl bg-white px-6 py-3 shadow-sm"
        >
          <img
            src={logo.src}
            alt={logo.name}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

export default function LogoMarquee() {
  return (
    <section
      aria-label="Brands we've worked with"
      className="mx-auto max-w-5xl px-4 sm:px-8 py-24 border-b border-border"
    >
      <h2 className="font-display text-4xl font-medium mb-4 text-bone">
        Brands we&rsquo;ve worked with
      </h2>
      <p className="text-muted mb-12 font-light leading-relaxed max-w-2xl">
        Work for household names across beauty, music, food, spirits, and
        student life.
      </p>
      <div className="logo-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="logo-marquee-track flex w-max">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
      <style>{`
        @keyframes logo-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .logo-marquee-track {
          animation: logo-marquee-scroll 32s linear infinite;
        }
        .logo-marquee:hover .logo-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .logo-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

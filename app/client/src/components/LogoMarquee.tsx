import { useState } from "react";

/**
 * LogoMarquee — scrolling strip of brands the founder has worked with.
 * Logos sit on white tiles (the supplied files are JPGs with white
 * backgrounds). The track is duplicated for a seamless loop; the second
 * copy is aria-hidden. Pauses on hover and via the pause/play control;
 * reduced-motion shows every logo in a static wrapping list (LUN-12).
 * Heading and supporting line are the approved LUN-8 wording.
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
      className={`flex shrink-0 items-center gap-6 pr-6${hidden ? " logo-marquee-duplicate" : ""}`}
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
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-label="Brands I have worked with"
      className="mx-auto max-w-5xl px-4 sm:px-8 py-24 border-b border-border"
    >
      <h2 className="font-display text-4xl font-medium mb-4 text-bone">
        Brands I have worked with
      </h2>
      <p className="text-muted mb-12 font-light leading-relaxed max-w-2xl">
        Selected brands I have supported through previous roles.
      </p>
      <div className="logo-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          className="logo-marquee-track flex w-max"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
        className="mt-8 rounded-full border border-gold/50 px-5 py-2 text-sm font-medium text-gold transition duration-200 hover:border-gold hover:bg-gold hover:text-black"
      >
        {paused ? "Play logo scroll" : "Pause logo scroll"}
      </button>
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
          .logo-marquee {
            overflow: visible;
            mask-image: none;
            -webkit-mask-image: none;
          }
          .logo-marquee-track {
            animation: none;
            flex-wrap: wrap;
            width: auto;
          }
          .logo-marquee-duplicate {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

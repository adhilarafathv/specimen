import Image from "next/image";
import Link from "next/link";
import heroBg from "../../public/hero-bg.jpg";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import {
  ABOUT_CONTENT,
  FOOTER_ITEMS,
  METHOD_STEPS,
  SYSTEM_PARTS,
  TRACKS,
} from "@/data/site";

function Hero() {
  return (
    <div className="hero">
      <Image
        src={heroBg}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="(max-width: 768px) 100vw, 1344px"
        placeholder="blur"
        className="hero-bg"
      />
      <div>
        <h1>
          <span>
            <i>Specimen</i>
          </span>
          <span>
            <i>Training</i>
          </span>
          <span>
            <i>Systems</i>
          </span>
        </h1>
        <p className="max-w-[34ch] text-[#c8c6c0] text-[1.15rem] mt-[1.1rem] mb-[1.4rem]">
          Structured strength and physique training, built around the person
          doing the work.
        </p>
        <div className="flex flex-wrap gap-[0.9rem]">
          <Link className="btn" href="/apply">
            Start training
          </Link>
          <a className="btn o" href="#tracks">
            See the tracks
          </a>
        </div>
      </div>
    </div>
  );
}

function SystemSection() {
  return (
    <section className="alt section-pad" id="system">
      <div className="wrap sys">
        <Reveal as="h2" className="section-title">
          One system. Six working parts.
        </Reveal>
        <ol>
          {SYSTEM_PARTS.map((item) => (
            <Reveal key={item.title} as="li">
              <b>{item.title}</b>
              <p className="text-[var(--muted)]">{item.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TracksSection() {
  return (
    <section className="section-pad" id="tracks">
      <div className="wrap">
        <Reveal as="h2" className="section-title">
          Choose your track.
        </Reveal>
        <div className="tracks">
          {TRACKS.map((track) => (
            <Reveal key={track.id} as="article" className="track">
              <h3>{track.title}</h3>
              <p className="text-[var(--muted)] max-w-[44ch]">
                {track.description}
              </p>
              <ul>
                {track.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link className="btn mt-auto" href={`/apply?track=${track.id}`}>
                Apply for this track
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MethodSection() {
  return (
    <section className="alt section-pad" id="method">
      <div className="wrap">
        <Reveal as="h2" className="section-title">
          How it runs.
        </Reveal>
        <ol className="steps">
          {METHOD_STEPS.map((step) => (
            <Reveal key={step.number} as="li">
              <i>{step.number}</i>
              <b className="block my-[0.4rem] text-[1.15rem]">{step.title}</b>
              <p className="text-[var(--muted)]">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section-pad border-b border-[var(--line)]" id="about">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-start">
          <div className="min-w-0">
            <Reveal
              as="p"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--red)] mb-3"
            >
              {ABOUT_CONTENT.eyebrow}
            </Reveal>
            <Reveal as="h2" className="section-title">
              {ABOUT_CONTENT.headline}
            </Reveal>

            <Reveal
              as="div"
              className="mt-8 pt-6 border-t border-[var(--line)] flex items-baseline gap-4 max-w-[34ch]"
            >
              <span className="font-[var(--font-display)] text-[3.5rem] sm:text-[4.25rem] font-black leading-none text-[var(--red)]">
                {ABOUT_CONTENT.yearsCount}
              </span>
              <span className="text-sm uppercase tracking-[0.08em] text-[var(--muted)] leading-snug">
                {ABOUT_CONTENT.yearsLabel}
              </span>
            </Reveal>
          </div>

          <div className="min-w-0 flex flex-col gap-5 lg:pt-6">
            <Reveal
              as="p"
              className="text-[1.15rem] sm:text-[1.25rem] leading-relaxed text-[var(--text)] max-w-[54ch]"
            >
              {ABOUT_CONTENT.introduction}
            </Reveal>
            {ABOUT_CONTENT.experienceAndJourney.map((paragraph) => (
              <Reveal
                key={paragraph}
                as="p"
                className="text-[var(--muted)] max-w-[58ch]"
              >
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>

        <div className="about-pillars">
          {ABOUT_CONTENT.pillars.map((pillar) => (
            <Reveal key={pillar.number} as="article" className="about-pillar">
              <i>{pillar.number}</i>
              <h3>{pillar.title}</h3>
              <p className="text-[var(--muted)]">{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const LOGO_3D_DEPTHS = [-7.5, -6, -4.5, -3, -1.5, 0, 1.5, 3, 4.5, 6, 7.5];

function Logo3D() {
  return (
    <div className="logo-3d-stage" aria-hidden="true">
      <div className="logo-3d-spinner">
        {LOGO_3D_DEPTHS.map((z, index) => {
          const isOuter = index === 0 || index === LOGO_3D_DEPTHS.length - 1;
          return (
            <Image
              key={z}
              src="/logo.png"
              alt=""
              width={520}
              height={313}
              className="logo-3d-layer"
              style={{
                transform: `translateZ(${z}px)`,
                filter: isOuter
                  ? "drop-shadow(0 0 18px rgba(255, 10, 26, 0.35))"
                  : "brightness(0.35)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function JoinSection() {
  return (
    <section className="section-pad text-left" id="join">
      <div className="wrap grid gap-10 sm:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
        <div>
          <Reveal as="h2" className="cta-title">
            Train like a specimen.
          </Reveal>
          <Reveal
            as="p"
            className="text-[var(--muted)] mt-[1.25rem] sm:mt-[1.5rem] max-w-[46ch]"
          >
            Complete the 4-step coaching intake—covering your training
            background, equipment, recovery capacity, and nutrition baseline.
            Every application is reviewed individually.
          </Reveal>
        </div>

        <Reveal
          as="div"
          className="flex flex-col items-center lg:items-end justify-between gap-10 pt-2"
        >
          <div className="flex flex-1 items-center justify-center lg:justify-end w-full">
            <Logo3D />
          </div>
          <Link href="/apply" className="btn w-full sm:w-auto">
            Start your application
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      style={{ padding: "2.5rem var(--pad)" }}
      className="border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-4 text-[var(--muted)] text-[0.9rem]"
    >
      <span>© 2026 Specimen Training Systems</span>
      <span className="flex flex-wrap gap-x-6 gap-y-2 break-words">
        {FOOTER_ITEMS.map((item) => (
          <span key={item.label} className="break-all sm:break-normal">
            {item.label}: {item.value}
          </span>
        ))}
      </span>
    </footer>
  );
}

export function LandingPage() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <SystemSection />
        <TracksSection />
        <MethodSection />
        <JoinSection />
      </main>
      <Footer />
    </>
  );
}

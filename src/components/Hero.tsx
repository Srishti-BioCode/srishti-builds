import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MonitorSmartphone } from 'lucide-react';
import { DEVELOPER, HERO_SPECIALTIES, TECH_STACK } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="hero-grid-surface relative overflow-hidden border-b border-[#E5E7EB] bg-[#FAFAFA] pt-10 pb-14 md:pt-16 md:pb-20"
    >
      {/* Subtle ambient cobalt wash for editorial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#1D4ED8]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Split-screen hero aligned to equal height */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <ProfileAvatar sizeClass="h-14 w-14 sm:h-16 sm:w-16 shadow-sm" />
              <div>
                <p className="font-display text-base font-semibold tracking-tight text-[#0F1115]">
                  {DEVELOPER.name}
                </p>
                <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                  {DEVELOPER.role}
                </p>
              </div>
            </div>

            <h1
              className="mt-6 font-display font-semibold tracking-[-0.03em] text-[#0F1115] text-[clamp(2.35rem,4.5vw,3.9rem)] leading-[1.05]"
              style={{ textWrap: 'balance' }}
            >
              Websites built to turn local visits into booked clients.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.68] text-[#525866] md:text-lg">
              I engineer fast, high-converting websites for coaching institutes,
              salons, and local businesses — pairing sharp mobile-first design
              with clean front-end code that converts visitors into admissions
              and appointments.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0F1115] px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-medium text-[#0F1115] hover:border-[#0F1115] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Work With Me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Clean unboxed developer stack row */}
            <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#525866]">
              {TECH_STACK.map((tech, idx) => (
                <span key={tech} className="flex items-center gap-3">
                  <span className="transition-colors hover:text-[#0F1115]">
                    {tech}
                  </span>
                  {idx < TECH_STACK.length - 1 && (
                    <span className="text-[#CBD5E1]" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#EFEFF1] shadow-[0_18px_50px_rgba(15,17,21,0.08)]">
              {!imageError ? (
                <img
                  src={DEVELOPER.heroImage}
                  alt="Minimalist freelance web developer studio desk in natural daylight"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F4F5F7] to-[#E5E7EB] p-8 text-center">
                  <MonitorSmartphone
                    className="h-8 w-8 text-[#525866]"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg font-semibold text-[#0F1115]">
                    {DEVELOPER.name}
                  </p>
                  <p className="text-sm text-[#525866]">
                    Web Design &amp; Front-End Development
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient caption framing */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F1115]/75 via-[#0F1115]/30 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-4 flex items-end justify-between text-white">
                <div>
                  <p className="font-mono text-[11px] text-white/80">
                    Selected Focus
                  </p>
                  <p className="font-display text-sm font-semibold tracking-tight">
                    Modern Front-End &amp; Local Web
                  </p>
                </div>
                <span className="font-mono text-[11px] text-white/80 tabular-nums">
                  2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width specialty strip below split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {HERO_SPECIALTIES.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-[11px] font-medium text-[#525866]">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-[#0F1115]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

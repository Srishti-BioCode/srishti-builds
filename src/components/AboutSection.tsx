import { DEVELOPER } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E5E7EB] bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Dark developer code card — clean syntax showcase */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#27272A] bg-[#0F1115] shadow-[0_20px_50px_rgba(15,17,21,0.14)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  profile.config.ts
                </span>
                <span className="w-8" aria-hidden="true" />
              </div>

              <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-[1.85] text-[#E4E4E7]">
                <code>
                  <span className="text-[#93C5FD]">export const</span>{' '}
                  <span className="text-white">developer</span>{' '}
                  <span className="text-[#A1A1AA]">=</span> {'{\n'}
                  {'  '}
                  <span className="text-[#A1A1AA]">name:</span>{' '}
                  <span className="text-[#86EFAC]">&apos;{DEVELOPER.name}&apos;</span>,{'\n'}
                  {'  '}
                  <span className="text-[#A1A1AA]">role:</span>{' '}
                  <span className="text-[#86EFAC]">&apos;{DEVELOPER.role}&apos;</span>,{'\n'}
                  {'  '}
                  <span className="text-[#A1A1AA]">focus:</span> [{'\n'}
                  {'    '}
                  <span className="text-[#86EFAC]">&apos;Coaching Institutes&apos;</span>,{'\n'}
                  {'    '}
                  <span className="text-[#86EFAC]">&apos;Salons &amp; Studios&apos;</span>,{'\n'}
                  {'    '}
                  <span className="text-[#86EFAC]">&apos;Local Businesses&apos;</span>,{'\n'}
                  {'  '}],{'\n'}
                  {'  '}
                  <span className="text-[#A1A1AA]">stack:</span> [
                  <span className="text-[#86EFAC]">&apos;React&apos;</span>,{' '}
                  <span className="text-[#86EFAC]">&apos;TypeScript&apos;</span>,{' '}
                  <span className="text-[#86EFAC]">&apos;Tailwind&apos;</span>],{'\n'}
                  {'  '}
                  <span className="text-[#A1A1AA]">priority:</span>{' '}
                  <span className="text-[#86EFAC]">&apos;Speed &amp; Conversion&apos;</span>,{'\n'}
                  {'}'};
                </code>
              </pre>
            </div>
          </div>

          {/* Editorial developer philosophy */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <ProfileAvatar sizeClass="h-12 w-12" />
              <div>
                <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                  About the Developer
                </p>
                <p className="font-display text-base font-semibold text-[#0F1115]">
                  Design Discipline Meets Clean Code
                </p>
              </div>
            </div>

            <h2
              className="mt-5 font-display text-3xl font-semibold tracking-[-0.025em] text-[#0F1115] md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Built like a product, priced for local businesses.
            </h2>

            <p className="mt-4 text-base leading-[1.7] text-[#525866]">
              Most small-business sites are slow templates cluttered with
              distractions. I write clean, maintainable front-end code that loads
              fast on mobile networks, reads effortlessly, and guides every
              visitor toward booking or getting in touch.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-[#E5E7EB] pt-6">
              <div>
                <p className="font-display text-base font-semibold text-[#0F1115]">
                  Clean Architecture
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#525866]">
                  Modular React components built to stay easy to update as your
                  business grows.
                </p>
              </div>
              <div>
                <p className="font-display text-base font-semibold text-[#0F1115]">
                  Sharp On Every Screen
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#525866]">
                  Tested carefully across mobile phones, tablets, and widescreen
                  desktop displays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

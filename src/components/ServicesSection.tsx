import { LayoutTemplate, MessageCircle, Smartphone } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/portfolio';

const SERVICE_ICONS = [LayoutTemplate, Smartphone, MessageCircle];

export function ServicesSection() {
  return (
    <>
      <section
        id="services"
        className="scroll-mt-16 border-b border-[#E5E7EB] bg-[#FAFAFA] py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Editorial heading column */}
            <div className="lg:col-span-4">
              <h2
                className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#0F1115] md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Services
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#525866]">
                Every website is built around the practical reality of how local
                customers discover your business, browse on their phone, and
                reach out to book.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex min-h-[42px] items-center text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-8 decoration-[#1D4ED8]/35 hover:decoration-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                Discuss your website scope
              </a>
            </div>

            {/* Numbered editorial service rows */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
                {SERVICES.map((service, idx) => {
                  const Icon = SERVICE_ICONS[idx] ?? LayoutTemplate;
                  return (
                    <article
                      key={service.index}
                      className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="flex items-start gap-4 sm:col-span-5">
                        <span className="font-display text-sm font-semibold text-[#1D4ED8] tabular-nums pt-0.5">
                          {service.index}.
                        </span>
                        <div>
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className="h-4 w-4 text-[#525866] shrink-0"
                              aria-hidden="true"
                            />
                            <h3 className="font-display text-xl font-semibold tracking-tight text-[#0F1115]">
                              {service.title}
                            </h3>
                          </div>
                          <p className="mt-2 text-xs font-medium text-[#525866]">
                            Ideal for: {service.bestFor}
                          </p>
                        </div>
                      </div>

                      <div className="sm:col-span-7">
                        <p className="text-sm leading-[1.65] text-[#525866]">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-sm text-[#0F1115]">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-baseline gap-2.5"
                            >
                              <span
                                className="text-[#1D4ED8] text-xs leading-none"
                                aria-hidden="true"
                              >
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Paced process strip */}
      <section
        id="process"
        className="scroll-mt-16 border-b border-[#E5E7EB] bg-white py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#0F1115] md:text-3xl">
              How We Go Live
            </h2>
            <p className="text-sm text-[#525866]">
              Straightforward process with zero unnecessary agency overhead.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="border-t border-[#E5E7EB] pt-6"
              >
                <p className="flex items-center gap-2 text-xs font-medium text-[#525866]">
                  <span className="font-display font-semibold text-[#1D4ED8] tabular-nums">
                    {step.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{step.timeframe}</span>
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0F1115]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#525866]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

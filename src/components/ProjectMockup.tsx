import { useState } from 'react';
import { ArrowUpRight, GraduationCap, Scissors } from 'lucide-react';
import { DEVELOPER, ProjectId } from '../data/portfolio';

interface ProjectMockupProps {
  projectId: ProjectId;
  displayUrl: string;
  variant?: 'card' | 'modal';
}

export function ProjectMockup({
  projectId,
  displayUrl,
  variant = 'card',
}: ProjectMockupProps) {
  const [salonImgError, setSalonImgError] = useState(false);

  const isModal = variant === 'modal';

  return (
    <div
      className={`flex h-full w-full flex-col overflow-hidden bg-[#F3F4F6] ${
        isModal ? 'rounded-xl border border-[#E5E7EB]' : ''
      }`}
    >
      {/* Minimal browser chrome */}
      <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-4 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#D4D4D8]" />
          <span className="h-2 w-2 rounded-full bg-[#D4D4D8]" />
          <span className="h-2 w-2 rounded-full bg-[#D4D4D8]" />
        </div>
        <div className="min-w-0 truncate rounded bg-[#F4F4F5] px-3 py-0.5 text-[11px] font-medium text-[#525866]">
          {displayUrl}
        </div>
        <div className="w-8 shrink-0" aria-hidden="true" />
      </div>

      {/* Project-specific authentic live preview */}
      {projectId === 'achieve-academy' ? (
        <div className="relative flex flex-1 flex-col justify-between bg-white p-5 sm:p-6">
          {/* Mini top navigation */}
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#1D4ED8] text-white">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <span className="font-display text-xs font-semibold tracking-tight text-[#0F1115]">
                Achieve Academy
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-[11px] font-medium text-[#525866]">
              <span>Batches</span>
              <span>Results</span>
              <span>Contact</span>
            </div>
          </div>

          {/* Mini hero statement */}
          <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-7">
              <p className="text-[11px] font-medium text-[#1D4ED8]">
                Lucknow · Admissions Open
              </p>
              <p className="mt-1.5 font-display text-lg sm:text-xl font-semibold leading-tight tracking-tight text-[#0F1115]">
                Structured Coaching for Board &amp; Competitive Exams
              </p>
              <div className="mt-3.5 flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1 rounded bg-[#1D4ED8] px-2.5 py-1.5 text-[11px] font-medium text-white">
                  Book Demo Class
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F1115]">
                  Direct Inquiry
                </span>
              </div>
            </div>

            <div className="sm:col-span-5">
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3">
                <p className="text-[10px] font-medium text-[#525866]">
                  Upcoming Programs
                </p>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-1.5 text-[11px]">
                    <span className="font-medium text-[#0F1115]">Class 9–10 Foundation</span>
                    <span className="text-[#525866] tabular-nums">Morning</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-1.5 text-[11px]">
                    <span className="font-medium text-[#0F1115]">Class 11–12 Science</span>
                    <span className="text-[#525866] tabular-nums">Evening</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[#0F1115]">Test Series Track</span>
                    <span className="text-[#525866] tabular-nums">Weekend</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom feature row */}
          <div className="grid grid-cols-3 gap-3 border-t border-[#E5E7EB] pt-3.5 text-[11px]">
            <div>
              <p className="font-semibold text-[#0F1115]">Small Batches</p>
              <p className="mt-0.5 text-[#525866]">Personal mentorship</p>
            </div>
            <div>
              <p className="font-semibold text-[#0F1115]">Weekly Tests</p>
              <p className="mt-0.5 text-[#525866]">Parent progress notes</p>
            </div>
            <div>
              <p className="font-semibold text-[#0F1115]">Direct Support</p>
              <p className="mt-0.5 text-[#525866]">Fast inquiry response</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid flex-1 grid-cols-12 bg-[#FAF9F7]">
          {/* Left editorial booking column */}
          <div className="col-span-7 flex flex-col justify-between p-5 sm:p-6">
            <div className="flex items-center gap-2 border-b border-[#E7E5E4] pb-3">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#1C1917] text-[#FAF9F7]">
                <Scissors className="h-3 w-3" aria-hidden="true" />
              </div>
              <span className="font-display text-xs font-semibold tracking-tight text-[#1C1917]">
                Aura Luxe Salon
              </span>
            </div>

            <div className="my-4">
              <p className="text-[11px] font-medium text-[#78716C]">
                Hair · Skin · Bridal Studio
              </p>
              <p className="mt-1.5 font-display text-lg sm:text-xl font-semibold leading-tight tracking-tight text-[#1C1917]">
                Calm Craftsmanship for Modern Beauty
              </p>
              <div className="mt-3.5 inline-flex items-center gap-1 rounded bg-[#1C1917] px-2.5 py-1.5 text-[11px] font-medium text-[#FAF9F7]">
                Book Appointment
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[#E7E5E4] pt-3 text-[11px]">
              <div className="flex items-center justify-between text-[#1C1917]">
                <span className="font-medium">Signature Hair Ritual</span>
                <span className="text-[#78716C] tabular-nums">60 min</span>
              </div>
              <div className="flex items-center justify-between text-[#1C1917]">
                <span className="font-medium">Bridal Styling Consult</span>
                <span className="text-[#78716C] tabular-nums">45 min</span>
              </div>
            </div>
          </div>

          {/* Right studio photograph cropped cleanly to avoid framed print text */}
          <div className="relative col-span-5 overflow-hidden bg-[#E7E5E4]">
            {!salonImgError ? (
              <img
                src={DEVELOPER.salonImage}
                alt="Minimalist luxury salon interior with ceramic bottles, brushed brass mirror, and folded linen"
                referrerPolicy="no-referrer"
                onError={() => setSalonImgError(true)}
                className="h-full w-full object-cover object-[18%_center] scale-[1.12]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5F5F4] to-[#E7E5E4] p-4 text-center">
                <Scissors className="h-6 w-6 text-[#57534E]" aria-hidden="true" />
                <span className="mt-2 font-display text-xs font-semibold text-[#1C1917]">
                  Aura Luxe
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

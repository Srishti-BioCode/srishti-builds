import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-[#E5E7EB] bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#0F1115] md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525866]">
              Live websites designed for clarity, speed on mobile devices, and
              straightforward customer inquiries.
            </p>
          </div>
          <p className="text-sm font-medium text-[#525866] tabular-nums whitespace-nowrap">
            Selected Work · {PROJECTS.length} Live Builds
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_18px_40px_rgba(15,17,21,0.06)]"
            >
              {/* Interactive preview area */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View project notes for ${project.title}`}
                className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#E5E7EB] text-left focus-visible:outline-offset-[-2px]"
              >
                <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.018]">
                  <ProjectMockup
                    projectId={project.id}
                    displayUrl={project.displayUrl}
                  />
                </div>
              </button>

              {/* Card body with zero-pill unboxed metadata */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] font-medium text-[#525866]">
                    <span className="text-[#1D4ED8] tabular-nums">{project.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </p>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#0F1115]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.68] text-[#525866]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
                  <div className="flex items-center gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0F1115] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[42px] items-center px-1 text-sm font-medium text-[#0F1115] hover:text-[#1D4ED8] transition-colors underline underline-offset-8 decoration-[#E5E7EB] hover:decoration-[#1D4ED8] whitespace-nowrap shrink-0"
                    >
                      Project Notes
                    </button>
                  </div>

                  <span className="font-mono text-[11px] text-[#525866] truncate max-w-[180px] hidden sm:inline">
                    {project.audience}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

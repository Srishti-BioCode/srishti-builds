import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-5">
          <div>
            <p className="text-xs font-medium text-[#525866]">
              <span>{project.category}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{project.stack}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#0F1115] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#525866] hover:bg-[#F4F4F5] hover:text-[#0F1115] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 aspect-[16/10] w-full">
          <ProjectMockup
            projectId={project.id}
            displayUrl={project.displayUrl}
            variant="modal"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold text-[#0F1115]">The Goal</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">
              {project.challenge}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#0F1115]">What Was Built</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-[#E5E7EB] pt-5">
          <h4 className="text-xs font-semibold text-[#0F1115]">Key Deliverables</h4>
          <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#525866]">
            {project.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F1115] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
          >
            <span>Live Preview</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm font-medium text-[#0F1115] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

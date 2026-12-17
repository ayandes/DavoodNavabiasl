import { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquireProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onInquireProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030514]/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-indigo-400/25 bg-[#090d28] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-indigo-400/15 px-6 py-4">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="font-mono-tabular text-[#20efdb]">Project {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/20 text-slate-300 hover:text-white hover:border-indigo-400/40 transition-colors cursor-pointer"
              aria-label="Previous project"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/20 text-slate-300 hover:text-white hover:border-indigo-400/40 transition-colors cursor-pointer"
              aria-label="Next project"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/20 text-slate-300 hover:text-white hover:border-indigo-400/40 transition-colors cursor-pointer"
              aria-label="Close project detail"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="relative h-64 sm:h-80 w-full border-b border-indigo-400/15">
          <ProjectArtwork variant={project.artVariant} className="h-full w-full" />
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <span className="font-mono-tabular text-xs text-slate-300 bg-[#06081d]/80 px-2.5 py-1 rounded">
              {project.countryCode} · {project.location}
            </span>
            <span className="font-mono-tabular text-xs text-slate-400 bg-[#06081d]/80 px-2.5 py-1 rounded">
              Abstract architectural study
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-indigo-400/15 pb-6">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                {project.location} <span aria-hidden="true">·</span> {project.role}
              </p>
            </div>
            <div className="sm:text-right">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#20efdb] tabular-nums">
                {project.area}
              </div>
              <div className="text-xs text-slate-400">{project.areaUnit}</div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-white">Architectural Brief</h3>
              <p className="text-sm leading-relaxed text-slate-300">{project.summary}</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-white">Spatial Strategy</h3>
              <p className="text-sm leading-relaxed text-slate-300">{project.spatialStrategy}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-indigo-400/15">
            <div className="text-xs text-slate-400">
              <span className="text-slate-200 font-medium">Scope: </span>
              {project.deliverables.join(' · ')}
            </div>
            <button
              type="button"
              onClick={() => onInquireProject(project)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3b5bff] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4d77ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inquire About Similar Scope</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { ResearchItem } from '../data/portfolioData';

interface ResearchModalProps {
  paper: ResearchItem | null;
  onClose: () => void;
}

export function ResearchModal({ paper, onClose }: ResearchModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!paper) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paper, onClose]);

  if (!paper) return null;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(paper.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030514]/85 backdrop-blur-md p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-indigo-400/25 bg-[#090d28] p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-indigo-400/15 pb-4">
          <div className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
            <span className="font-mono-tabular text-[#20efdb]">{paper.year}</span>
            <span aria-hidden="true">·</span>
            <span>{paper.venue}</span>
            <span aria-hidden="true">·</span>
            <span>{paper.location}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/20 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
            aria-label="Close research abstract"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="research-modal-title"
          className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug"
        >
          {paper.title}
        </h2>

        <p className="text-sm leading-relaxed text-slate-300">{paper.abstract}</p>

        <div className="text-xs text-slate-400">
          <span className="text-slate-200 font-medium">Focus Areas: </span>
          {paper.themes.join(' · ')}
        </div>

        <div className="rounded-xl border border-indigo-400/15 bg-[#06081d] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-400">Reference Citation</span>
            <button
              type="button"
              onClick={handleCopyCitation}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#20efdb] hover:text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Citation</span>
                </>
              )}
            </button>
          </div>
          <p className="text-xs leading-relaxed text-slate-300 font-mono-tabular">
            {paper.citation}
          </p>
        </div>
      </div>
    </div>
  );
}

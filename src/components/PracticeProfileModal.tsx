import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { PRACTICE_PROFILE } from '../data/portfolioData';

export type InfoModalType = 'profile' | 'terms' | 'privacy' | null;

interface PracticeProfileModalProps {
  modalType: InfoModalType;
  onClose: () => void;
  onOpenInquiry: () => void;
}

export function PracticeProfileModal({
  modalType,
  onClose,
  onOpenInquiry,
}: PracticeProfileModalProps) {
  useEffect(() => {
    if (!modalType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalType, onClose]);

  if (!modalType) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030514]/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-indigo-400/25 bg-[#090d28] p-6 sm:p-8 shadow-2xl space-y-6 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-indigo-400/15 pb-4">
          <div>
            <span className="text-xs font-medium text-[#20efdb]">
              {modalType === 'profile'
                ? 'Practice Profile'
                : modalType === 'terms'
                ? 'Legal Notice'
                : 'Data & Privacy'}
            </span>
            <h2
              id="info-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-white"
            >
              {modalType === 'profile'
                ? `${PRACTICE_PROFILE.principal} — ${PRACTICE_PROFILE.company}`
                : modalType === 'terms'
                ? 'Terms of Use'
                : 'Privacy Policy'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/20 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
            aria-label="Close window"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {modalType === 'profile' && (
          <div className="space-y-6 text-sm leading-relaxed text-slate-300">
            <p>
              Led by Senior Architect and Architectural Engineer{' '}
              <strong className="text-white">{PRACTICE_PROFILE.principal}</strong>,{' '}
              <strong className="text-white">{PRACTICE_PROFILE.company}</strong> (established in{' '}
              {PRACTICE_PROFILE.headquarters}) delivers architectural vision, destination
              masterplanning, and BIM-coordinated project leadership for complex developments across
              Europe, Türkiye, and the Middle East.
            </p>

            <div className="grid gap-5 sm:grid-cols-2 border-y border-indigo-400/15 py-5">
              <div>
                <h3 className="text-xs font-semibold text-slate-400 mb-2">Regions Served</h3>
                <p className="text-slate-200">{PRACTICE_PROFILE.regions.join(' · ')}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-slate-400 mb-2">Working Languages</h3>
                <p className="text-slate-200">{PRACTICE_PROFILE.languages.join(' · ')}</p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-400 mb-2">
                Credentials &amp; Affiliations
              </h3>
              <ul className="space-y-1.5 text-slate-200">
                {PRACTICE_PROFILE.credentials.map((cred) => (
                  <li key={cred}>— {cred}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap gap-4 text-xs">
                {PRACTICE_PROFILE.externalLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-[#20efdb] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInquiry();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#3b5bff] px-4 py-2 text-sm font-medium text-white hover:bg-[#4d77ff] transition-colors cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {modalType === 'terms' && (
          <div className="space-y-4 text-sm leading-relaxed text-slate-300">
            <p>
              All architectural project descriptions, original abstract architectural illustrations,
              research summaries, and editorial texts presented on this portfolio are the
              intellectual property of Davood Navabiasl and Ayandes OÜ.
            </p>
            <p>
              Visual illustrations shown in the Selected Projects gallery are original abstract
              architectural studies created to communicate spatial concepts and massing relationships;
              they do not represent on-site photography of completed structures.
            </p>
            <p>
              Project area figures and roles reflect documented architectural involvement between
              2007 and the present. For licensing, press, or partnership permissions, contact{' '}
              <a
                href={`mailto:${PRACTICE_PROFILE.email}`}
                className="text-[#20efdb] hover:underline"
              >
                {PRACTICE_PROFILE.email}
              </a>
              .
            </p>
          </div>
        )}

        {modalType === 'privacy' && (
          <div className="space-y-4 text-sm leading-relaxed text-slate-300">
            <p>
              This portfolio respects your privacy. No invasive third-party advertising trackers or
              behavioral profiling scripts are used on this website.
            </p>
            <p>
              Any project brief details entered into the Project Inquiry Form are stored locally in
              your browser solely for your own reference and to prepare your direct email message to{' '}
              <a
                href={`mailto:${PRACTICE_PROFILE.email}`}
                className="text-[#20efdb] hover:underline"
              >
                {PRACTICE_PROFILE.email}
              </a>
              .
            </p>
            <p>
              You may clear saved local inquiry records at any time directly from the inquiry panel
              or via your browser storage settings.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

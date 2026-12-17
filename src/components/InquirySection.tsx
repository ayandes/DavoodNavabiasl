import { useState, useEffect, FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Trash2 } from 'lucide-react';
import { PRACTICE_PROFILE } from '../data/portfolioData';

export interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  discipline: string;
  location: string;
  scale: string;
  brief: string;
  createdAt: string;
}

interface InquirySectionProps {
  preselectedDiscipline?: string;
  preselectedContext?: string;
  formOpenSignal: number;
}

const DISCIPLINE_OPTIONS = [
  'Hospitality & Destination Design',
  'Luxury Residential & Mixed-Use',
  'Urban Design & Masterplanning',
  'Architecture & BIM Delivery',
];

const STORAGE_KEY = 'dn_portfolio_inquiries_v1';

export function InquirySection({
  preselectedDiscipline,
  preselectedContext,
  formOpenSignal,
}: InquirySectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState(DISCIPLINE_OPTIONS[0]);
  const [location, setLocation] = useState('');
  const [scale, setScale] = useState('');
  const [brief, setBrief] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (formOpenSignal > 0) {
      setIsFormOpen(true);
      setSubmittedRecord(null);
    }
  }, [formOpenSignal]);

  useEffect(() => {
    if (preselectedDiscipline) {
      setDiscipline(preselectedDiscipline);
    }
  }, [preselectedDiscipline]);

  useEffect(() => {
    if (preselectedContext) {
      setBrief((prev) => (prev.trim() ? prev : preselectedContext));
    }
  }, [preselectedContext]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PRACTICE_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = (record?: SavedInquiry) => {
    const targetDiscipline = record?.discipline ?? discipline;
    const subject = encodeURIComponent(`Architectural Project Inquiry — ${targetDiscipline}`);
    const bodyLines = [
      `Name: ${record?.name ?? (name || '—')}`,
      `Email: ${record?.email ?? (email || '—')}`,
      `Discipline: ${targetDiscipline}`,
      `Project Location: ${record?.location ?? (location || '—')}`,
      `Estimated Area / Scale: ${record?.scale ?? (scale || '—')}`,
      '',
      'Project Brief:',
      record?.brief ?? (brief || ''),
    ];
    return `mailto:${PRACTICE_PROFILE.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const record: SavedInquiry = {
      id: `${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      discipline,
      location: location.trim() || 'To be confirmed',
      scale: scale.trim() || 'To be confirmed',
      brief: brief.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    const updated = [record, ...savedInquiries].slice(0, 5);
    setSavedInquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota failures
    }
    setSubmittedRecord(record);
    setName('');
    setEmail('');
    setLocation('');
    setScale('');
    setBrief('');
  };

  const handleClearSaved = () => {
    setSavedInquiries([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative py-24 sm:py-28 border-t border-indigo-400/15"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-3xl text-center space-y-5">
          <div className="flex items-center justify-center gap-3 text-xs font-medium tracking-wider text-slate-400">
            <span className="font-mono-tabular text-[#20efdb]">07</span>
            <span aria-hidden="true">·</span>
            <span>Let&apos;s Create Something</span>
          </div>

          <h2
            id="contact-title"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white"
          >
            Let&apos;s build{' '}
            <span className="font-editorial italic font-normal text-gradient-arch">
              what&apos;s next.
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-base text-slate-300 leading-relaxed">
            Looking for architectural vision, hospitality or residential masterplanning, or BIM-led
            design leadership? Start a conversation directly or prepare a structured project brief.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={() => {
                setIsFormOpen((prev) => !prev);
                setSubmittedRecord(null);
              }}
              aria-expanded={isFormOpen}
              className="inline-flex items-center gap-2 rounded-lg bg-[#3b5bff] px-6 py-3 text-sm font-medium text-white hover:bg-[#4d77ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isFormOpen ? 'Hide Inquiry Form' : 'Open Project Inquiry Form'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={`mailto:${PRACTICE_PROFILE.email}?subject=Architectural%20Project%20Inquiry`}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-400/25 px-5 py-3 text-sm font-medium text-slate-200 hover:border-indigo-400/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4 text-[#20efdb]" aria-hidden="true" />
              <span>Email Directly</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono-tabular text-slate-400 hover:text-[#20efdb] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#20efdb]" aria-hidden="true" />
                  <span className="text-[#20efdb]">Copied {PRACTICE_PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{PRACTICE_PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive Project Inquiry Form */}
        {isFormOpen && (
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-indigo-400/20 bg-[#090d28]/90 p-6 sm:p-8">
            {submittedRecord ? (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-indigo-400/15 pb-4">
                  <div>
                    <span className="text-xs font-medium text-[#20efdb]">
                      Project Brief Prepared
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                      Ready to send to Davood Navabiasl
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="rounded-lg border border-indigo-400/20 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    New Brief
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Your inquiry brief has been saved locally in this browser. Click below to open
                  your mail client with the complete brief addressed to{' '}
                  <span className="text-white font-medium">{PRACTICE_PROFILE.email}</span>.
                </p>

                <div className="grid gap-3 rounded-xl border border-indigo-400/15 bg-[#06081d] p-4 text-xs text-slate-300 sm:grid-cols-2">
                  <div>
                    <span className="text-slate-500">Contact: </span>
                    <span className="text-white">{submittedRecord.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Discipline: </span>
                    <span className="text-white">{submittedRecord.discipline}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Location: </span>
                    <span className="text-white">{submittedRecord.location}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Scale: </span>
                    <span className="text-white">{submittedRecord.scale}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submittedRecord)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#3b5bff] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4d77ff] transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send via Email Client</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-400/15 pb-4">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Project Inquiry Brief
                  </h3>
                  <span className="text-xs text-slate-400">
                    Ayandes OÜ · Tallinn &amp; International
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">
                    Primary Discipline
                  </label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {DISCIPLINE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setDiscipline(option)}
                        aria-pressed={discipline === option}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                          discipline === option
                            ? 'border-[#20efdb]/60 bg-[#3b5bff]/20 text-white'
                            : 'border-indigo-400/15 bg-[#06081d]/70 text-slate-300 hover:border-indigo-400/35'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name or organization"
                      className="w-full rounded-lg border border-indigo-400/20 bg-[#06081d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#20efdb] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-lg border border-indigo-400/20 bg-[#06081d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#20efdb] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-location"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Site Location
                    </label>
                    <input
                      id="inquiry-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Istanbul, Tallinn, Dubai"
                      className="w-full rounded-lg border border-indigo-400/20 bg-[#06081d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#20efdb] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-scale"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Approximate Scale (m²)
                    </label>
                    <input
                      id="inquiry-scale"
                      type="text"
                      value={scale}
                      onChange={(e) => setScale(e.target.value)}
                      placeholder="e.g. 25,000 m²"
                      className="w-full rounded-lg border border-indigo-400/20 bg-[#06081d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#20efdb] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Project Scope &amp; Objectives *
                  </label>
                  <textarea
                    id="inquiry-brief"
                    required
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share site context, program goals, timeline, or collaboration scope..."
                    className="w-full rounded-lg border border-indigo-400/20 bg-[#06081d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#20efdb] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-slate-400">
                    Direct recipient: {PRACTICE_PROFILE.email}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#3b5bff] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4d77ff] transition-colors cursor-pointer"
                  >
                    <span>Prepare Project Brief</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}

            {/* Saved local inquiry drafts */}
            {savedInquiries.length > 0 && !submittedRecord && (
              <div className="mt-6 border-t border-indigo-400/15 pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    Recent Local Briefs ({savedInquiries.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleClearSaved}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {savedInquiries.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-indigo-400/10 bg-[#06081d]/70 px-3.5 py-2.5 text-xs"
                    >
                      <div className="text-slate-300">
                        <span className="text-white font-medium">{item.discipline}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.location}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-slate-400">{item.createdAt}</span>
                      </div>
                      <a
                        href={buildMailtoHref(item)}
                        className="text-[#20efdb] hover:underline font-medium"
                      >
                        Re-open Email ↗
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <span>Designing for Tomorrow, Today</span>
          <span aria-hidden="true">·</span>
          <span>Global Perspective</span>
          <span aria-hidden="true">·</span>
          <span>Architectural Precision</span>
        </div>
      </div>
    </section>
  );
}

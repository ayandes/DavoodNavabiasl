import { useState, useMemo } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import {
  HERO_METRICS,
  EXPERTISE_DISCIPLINES,
  SELECTED_PROJECTS,
  EXPERIENCE_TIMELINE,
  RESEARCH_PAPERS,
  RECOGNITIONS,
  PRACTICE_PROFILE,
  ProjectCategory,
  ProjectItem,
  ResearchItem,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroArchitecturalDrawing } from './components/HeroArchitecturalDrawing';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { ResearchModal } from './components/ResearchModal';
import { PracticeProfileModal, InfoModalType } from './components/PracticeProfileModal';
import { InquirySection } from './components/InquirySection';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'residential', label: 'Residential' },
  { id: 'urban', label: 'Urban' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedResearch, setSelectedResearch] = useState<ResearchItem | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [inquiryDiscipline, setInquiryDiscipline] = useState<string | undefined>(undefined);
  const [inquiryContext, setInquiryContext] = useState<string | undefined>(undefined);
  const [formOpenSignal, setFormOpenSignal] = useState(0);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return SELECTED_PROJECTS;
    return SELECTED_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const scrollToInquiry = (discipline?: string, context?: string) => {
    if (discipline) setInquiryDiscipline(discipline);
    if (context) setInquiryContext(context);
    setFormOpenSignal((n) => n + 1);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStepProject = (direction: -1 | 1) => {
    if (!selectedProject) return;
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  return (
    <div id="top" className="min-h-screen bg-[#06081d] text-slate-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#3b5bff] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onOpenInquiry={() => scrollToInquiry()} />

      <main id="main">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-20">
          <div
            className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-[#3b5bff]/12 blur-[120px]"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Typographic Hierarchy */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-slate-400">
                    <span>Senior Architect</span>
                    <span aria-hidden="true">·</span>
                    <span>Designing What&apos;s Next</span>
                  </div>

                  <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.03] text-white max-w-xl">
                    Beyond the{' '}
                    <span className="font-editorial italic font-normal text-gradient-arch">
                      expected.
                    </span>
                  </h1>

                  <p className="max-w-lg text-lg sm:text-xl leading-relaxed text-slate-200">
                    Architecture at the intersection of{' '}
                    <strong className="font-semibold text-white">bold imagination</strong>,
                    meticulous engineering, and human experience.
                  </p>

                  <p className="max-w-lg text-sm sm:text-base leading-relaxed text-slate-400">
                    Davood Navabiasl — architect, designer, and researcher shaping hospitality
                    destinations, residential environments, and urban futures.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#3b5bff] px-6 py-3 text-sm font-medium text-white hover:bg-[#4d77ff] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore the Work</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#about"
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Discover the Practice</span>
                      <ArrowDown className="h-4 w-4 text-[#20efdb]" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-indigo-400/15 pt-5 text-xs text-slate-400">
                  <span>Design · Engineering · Human Experience</span>
                  <span className="font-mono-tabular">Est. 2007 — Global Practice</span>
                </div>
              </div>

              {/* Right Column: Interactive Architectural Elevation Drawing */}
              <div className="lg:col-span-6">
                <HeroArchitecturalDrawing />
              </div>
            </div>

            {/* 4-Column Full-Width KPI Strip Below Hero Split */}
            <div
              aria-label="Practice highlights"
              className="mt-10 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-indigo-400/15 rounded-2xl border border-indigo-400/15 bg-[#090d28]/75"
            >
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="px-6 py-6">
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                    {metric.value}
                    {metric.suffix && <span className="text-[#20efdb]">{metric.suffix}</span>}
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-slate-400">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: THE PERSPECTIVE (ABOUT) */}
        <section id="about" aria-labelledby="about-title" className="py-24 border-t border-indigo-400/15">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="font-mono-tabular text-[#20efdb]">01</span>
                  <span aria-hidden="true">·</span>
                  <span>The Perspective</span>
                </div>
                <h2
                  id="about-title"
                  className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                >
                  Built on vision.{' '}
                  <span className="text-gradient-arch">Defined by impact.</span>
                </h2>
              </div>

              <div className="lg:col-span-8 grid gap-8 md:grid-cols-2">
                <p className="text-xl sm:text-2xl font-display font-medium leading-snug text-slate-200">
                  Not simply creating buildings.{' '}
                  <span className="text-white">Creating experiences that outlast them.</span>
                </p>

                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  <p>
                    Davood Navabiasl is a senior architect and architectural engineer with more than
                    15 years of experience across luxury hospitality, large-scale residential
                    communities, mixed-use developments, and urban design.
                  </p>
                  <p>
                    From concept development to multidisciplinary coordination, the practice unites
                    creative ambition with technical rigor — delivering environments defined by
                    clarity, longevity, and precision.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setInfoModal('profile')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#20efdb] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Read Full Practice Profile</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Marquee Section Divider */}
          <div
            className="mt-20 overflow-hidden border-y border-indigo-400/10 py-4 text-xs font-medium tracking-widest uppercase text-slate-400"
            aria-hidden="true"
          >
            <div className="animate-marquee gap-10">
              <span>Design Without Limits</span>
              <span>·</span>
              <span>Think Beyond Form</span>
              <span>·</span>
              <span>Precision In Practice</span>
              <span>·</span>
              <span>Human-Centered Architecture</span>
              <span>·</span>
              <span>Design Without Limits</span>
              <span>·</span>
              <span>Think Beyond Form</span>
              <span>·</span>
              <span>Precision In Practice</span>
              <span>·</span>
              <span>Human-Centered Architecture</span>
              <span>·</span>
            </div>
          </div>
        </section>

        {/* SECTION 02: THE PRACTICE (EXPERTISE) */}
        <section id="expertise" aria-labelledby="expertise-title" className="py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-indigo-400/15 pb-10">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="font-mono-tabular text-[#20efdb]">02</span>
                  <span aria-hidden="true">·</span>
                  <span>The Practice</span>
                </div>
                <h2
                  id="expertise-title"
                  className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
                >
                  Where ideas <span className="text-gradient-arch">become places.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-slate-400 leading-relaxed">
                Cross-disciplinary architectural thinking that transforms complex briefs into
                distinctive environments.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {EXPERTISE_DISCIPLINES.map((item) => (
                <article
                  key={item.number}
                  className="flex flex-col justify-between rounded-2xl border border-indigo-400/15 bg-[#090d28]/75 p-6 hover:border-indigo-400/35 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="font-mono-tabular text-xs text-[#20efdb]">{item.number}</div>
                    <h3 className="font-display text-xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">{item.description}</p>
                    <ul className="space-y-1.5 pt-2 text-xs text-slate-400">
                      {item.capabilities.map((cap) => (
                        <li key={cap}>· {cap}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-indigo-400/15 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (item.filterCategory !== 'all') {
                          setActiveCategory(item.filterCategory);
                          document
                            .getElementById('projects')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          scrollToInquiry(item.title);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-[#20efdb] transition-colors cursor-pointer"
                    >
                      <span>{item.focusLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 03: SELECTED PROJECTS */}
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="py-24 border-t border-indigo-400/15"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="font-mono-tabular text-[#20efdb]">03</span>
                  <span aria-hidden="true">·</span>
                  <span>Selected Projects · 2017—2025</span>
                </div>
                <h2
                  id="projects-title"
                  className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
                >
                  Selected work<span className="text-[#20efdb]">.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
                Different scales. Different contexts. One commitment to exceptional architecture.
              </p>
            </div>

            {/* Filter Bar */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-indigo-400/15 py-4">
              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-indigo-400/15 bg-[#090d28] p-1"
                role="group"
                aria-label="Filter projects by discipline"
              >
                {FILTER_TABS.map((tab) => {
                  const count =
                    tab.id === 'all'
                      ? SELECTED_PROJECTS.length
                      : SELECTED_PROJECTS.filter((p) => p.category === tab.id).length;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveCategory(tab.id)}
                      aria-pressed={activeCategory === tab.id}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeCategory === tab.id
                          ? 'bg-[#3b5bff] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {tab.label} ({String(count).padStart(2, '0')})
                    </button>
                  );
                })}
              </div>

              <span className="font-mono-tabular text-xs text-slate-400" role="status" aria-live="polite">
                Showing {String(filteredProjects.length).padStart(2, '0')} Projects
              </span>
            </div>

            {/* Bento Project Grid */}
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, idx) => {
                const isFeatured = activeCategory === 'all' && idx === 0;
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-400/15 bg-[#090d28]/75 hover:border-indigo-400/40 transition-colors ${
                      isFeatured ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex h-full flex-col text-left cursor-pointer focus-visible:outline-none"
                    >
                      <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-indigo-400/15">
                        <ProjectArtwork
                          variant={project.artVariant}
                          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-xs font-mono-tabular text-slate-300">
                          <span>Study {project.index}</span>
                          <span>
                            {project.countryCode} · {project.year}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="text-xs text-slate-400">
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true"> · </span>
                            <span className="font-mono-tabular">{project.year}</span>
                          </div>
                          <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-[#20efdb] transition-colors">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-400">
                            {project.location} <span aria-hidden="true">·</span> {project.role}
                          </p>
                        </div>

                        <div className="mt-6 flex items-end justify-between border-t border-indigo-400/15 pt-4">
                          <div>
                            <div className="font-display text-2xl font-semibold text-white tabular-nums">
                              {project.area}
                            </div>
                            <div className="text-xs text-slate-400">{project.areaUnit}</div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#20efdb]">
                            <span>Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
              <p>
                Visual artwork is original abstract architectural illustration, not photography or a
                representation of completed buildings.
              </p>
              <button
                type="button"
                onClick={() => scrollToInquiry()}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#20efdb] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start a New Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* ARCHITECTURAL PRINCIPLE INTERLUDE */}
        <section
          aria-labelledby="philosophy-title"
          className="py-20 border-y border-indigo-400/15 bg-[#080c24]"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-3 text-xs font-medium text-slate-400">
                The Creative Principle
              </div>
              <div className="lg:col-span-7 space-y-4">
                <h2
                  id="philosophy-title"
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
                >
                  A space is never just a space<span className="text-[#20efdb]">.</span>
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                  It is an encounter. A feeling. A possibility. The most powerful architecture does
                  more than meet a brief — it changes how we experience the world.
                </p>
              </div>
              <div className="lg:col-span-2 lg:text-right font-mono-tabular text-xs text-slate-400">
                D / N — 2026
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: EXPERIENCE TIMELINE */}
        <section id="experience" aria-labelledby="experience-title" className="py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="font-mono-tabular text-[#20efdb]">04</span>
                  <span aria-hidden="true">·</span>
                  <span>The Journey · 2007—Present</span>
                </div>
                <h2
                  id="experience-title"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                >
                  Experience <span className="text-gradient-arch">in motion.</span>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-400">
                  A progressive career connecting architectural vision with real-world delivery and
                  engineering leadership.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-indigo-400/15 border-y border-indigo-400/15">
                {EXPERIENCE_TIMELINE.map((exp) => (
                  <article
                    key={exp.number}
                    className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <div className="sm:col-span-3 font-mono-tabular text-xs text-[#20efdb]">
                      {exp.period}
                    </div>
                    <div className="sm:col-span-8 space-y-1.5">
                      <h3 className="font-display text-lg font-semibold text-white">{exp.role}</h3>
                      <p className="text-sm text-slate-300">
                        {exp.organization} <span aria-hidden="true">·</span> {exp.location}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-400">{exp.highlight}</p>
                    </div>
                    <div className="hidden sm:block sm:col-span-1 text-right font-mono-tabular text-xs text-slate-500">
                      {exp.number}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: RESEARCH & PUBLICATIONS */}
        <section
          id="research"
          aria-labelledby="research-title"
          className="py-24 border-t border-indigo-400/15"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                    <span className="font-mono-tabular text-[#20efdb]">05</span>
                    <span aria-hidden="true">·</span>
                    <span>Thinking &amp; Research</span>
                  </div>
                  <h2
                    id="research-title"
                    className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                  >
                    Ideas worth <span className="text-gradient-arch">exploring.</span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-slate-400">
                  Research is a vital part of the practice — investigating architecture,
                  sustainability, water recycling, and the evolving relationship between people and
                  place.
                </p>

                <div className="rounded-2xl border border-indigo-400/15 bg-[#090d28]/75 p-6">
                  <div className="font-display text-4xl font-semibold text-white tabular-nums">
                    18
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    Published Research Papers &amp; International Conference Works
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 divide-y divide-indigo-400/15 border-y border-indigo-400/15">
                {RESEARCH_PAPERS.map((paper) => (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => setSelectedResearch(paper)}
                    className="group w-full py-6 text-left grid gap-3 sm:grid-cols-12 sm:items-center hover:bg-indigo-400/5 px-3 -mx-3 rounded-lg transition-colors cursor-pointer"
                  >
                    <span className="sm:col-span-2 font-mono-tabular text-xs text-[#20efdb]">
                      {paper.year}
                    </span>
                    <div className="sm:col-span-9 space-y-1">
                      <h3 className="font-display text-base sm:text-lg font-medium text-white group-hover:text-[#20efdb] transition-colors">
                        {paper.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {paper.venue} <span aria-hidden="true">·</span> {paper.location}
                      </p>
                    </div>
                    <span className="sm:col-span-1 flex sm:justify-end text-slate-400 group-hover:text-[#20efdb] transition-colors">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 06: RECOGNITION */}
        <section
          aria-labelledby="recognition-title"
          className="py-24 border-t border-indigo-400/15 bg-[#080c24]/60"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="font-mono-tabular text-[#20efdb]">06</span>
                  <span aria-hidden="true">·</span>
                  <span>Recognition</span>
                </div>
                <h2
                  id="recognition-title"
                  className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                >
                  Recognized for the{' '}
                  <span className="font-editorial italic font-normal text-gradient-arch">
                    thinking.
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-8 divide-y divide-indigo-400/15 border-y border-indigo-400/15">
                {RECOGNITIONS.map((item) => (
                  <div
                    key={item.title}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="sm:col-span-2 font-mono-tabular text-xs text-[#20efdb]">
                      {item.year}
                    </span>
                    <div className="sm:col-span-10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <span className="font-display text-base font-medium text-white">
                        {item.title}
                      </span>
                      <span className="text-xs text-slate-400">{item.issuer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 07: CONTACT & PROJECT INQUIRY */}
        <InquirySection
          preselectedDiscipline={inquiryDiscipline}
          preselectedContext={inquiryContext}
          formOpenSignal={formOpenSignal}
        />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-indigo-400/15 bg-[#050718] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-3">
              <a
                href="#top"
                className="font-display text-lg font-semibold text-white hover:text-[#20efdb] transition-colors"
              >
                Davood Navabiasl
              </a>
              <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
                Architecture crafted with curiosity. Spaces designed to leave an impression.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <div className="text-xs font-semibold text-slate-400">Navigation</div>
              <div className="flex flex-col gap-2 text-slate-300">
                <button
                  type="button"
                  onClick={() => setInfoModal('profile')}
                  className="text-left hover:text-[#20efdb] transition-colors cursor-pointer"
                >
                  Practice Profile
                </button>
                <a href="#expertise" className="hover:text-[#20efdb] transition-colors">
                  Expertise
                </a>
                <a href="#projects" className="hover:text-[#20efdb] transition-colors">
                  Projects
                </a>
                <a href="#experience" className="hover:text-[#20efdb] transition-colors">
                  Experience
                </a>
                <a href="#research" className="hover:text-[#20efdb] transition-colors">
                  Research
                </a>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <div className="text-xs font-semibold text-slate-400">Profiles &amp; Legal</div>
              <div className="flex flex-col gap-2 text-slate-300">
                {PRACTICE_PROFILE.externalLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#20efdb] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => setInfoModal('terms')}
                  className="text-left hover:text-[#20efdb] transition-colors cursor-pointer"
                >
                  Terms of Use
                </button>
                <button
                  type="button"
                  onClick={() => setInfoModal('privacy')}
                  className="text-left hover:text-[#20efdb] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-indigo-400/15 pt-6 text-xs text-slate-500">
            <span>
              © {new Date().getFullYear()} Davood Navabiasl · Ayandes OÜ. All rights reserved.
            </span>
            <a href="#top" className="hover:text-slate-300 transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => handleStepProject(-1)}
        onNext={() => handleStepProject(1)}
        onInquireProject={(project) => {
          setSelectedProject(null);
          const disciplineMap: Record<Exclude<ProjectCategory, 'all'>, string> = {
            hospitality: 'Hospitality & Destination Design',
            residential: 'Luxury Residential & Mixed-Use',
            urban: 'Urban Design & Masterplanning',
          };
          scrollToInquiry(
            disciplineMap[project.category],
            `Inquiry inspired by ${project.title} (${project.area} m², ${project.location}).`
          );
        }}
      />

      <ResearchModal paper={selectedResearch} onClose={() => setSelectedResearch(null)} />

      <PracticeProfileModal
        modalType={infoModal}
        onClose={() => setInfoModal(null)}
        onOpenInquiry={() => scrollToInquiry()}
      />
    </div>
  );
}

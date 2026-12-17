import { useState } from 'react';

type DrawingLayer = 'all' | 'core' | 'wings' | 'datum';

const LAYER_OPTIONS: { id: DrawingLayer; label: string }[] = [
  { id: 'all', label: 'Full Study' },
  { id: 'core', label: 'Primary Tower' },
  { id: 'wings', label: 'Pavilion Wings' },
  { id: 'datum', label: 'Site Datum' },
];

export function HeroArchitecturalDrawing() {
  const [activeLayer, setActiveLayer] = useState<DrawingLayer>('all');

  const dimClass = (layer: Exclude<DrawingLayer, 'all'>) =>
    activeLayer === 'all' || activeLayer === layer
      ? 'opacity-100 transition-opacity duration-200'
      : 'opacity-20 transition-opacity duration-200';

  return (
    <div className="relative flex h-full min-h-[420px] lg:min-h-[540px] flex-col justify-between rounded-2xl border border-indigo-400/20 bg-[#090d28]/90 p-5 sm:p-6 overflow-hidden">
      {/* Subtle blueprint grid */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" aria-hidden="true" />

      {/* Top caption & layer selector */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-tabular text-xs text-slate-400">
          Fig. 01 — Form &amp; Spatial Structure
        </span>

        <div
          className="inline-flex items-center gap-1 rounded-lg border border-indigo-400/15 bg-[#06081d]/80 p-1"
          role="group"
          aria-label="Inspect architectural drawing layers"
        >
          {LAYER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setActiveLayer(opt.id)}
              aria-pressed={activeLayer === opt.id}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeLayer === opt.id
                  ? 'bg-[#3b5bff] text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Isometric SVG Architectural Linework */}
      <div className="relative z-10 my-2 flex flex-1 items-center justify-center">
        <svg
          className="w-full max-w-[540px] h-auto"
          viewBox="0 0 760 680"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Isometric architectural elevation study showing primary central tower, stepped pavilion wings, and site datum grid"
        >
          <defs>
            <linearGradient id="heroFaceA" x1="180" y1="50" x2="620" y2="630" gradientUnits="userSpaceOnUse">
              <stop stopColor="#203DFF" stopOpacity="0.72" />
              <stop offset="0.48" stopColor="#281285" stopOpacity="0.65" />
              <stop offset="1" stopColor="#080C36" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="heroFaceB" x1="160" y1="210" x2="600" y2="660" gradientUnits="userSpaceOnUse">
              <stop stopColor="#693DFD" stopOpacity="0.78" />
              <stop offset="0.75" stopColor="#11104A" stopOpacity="0.6" />
              <stop offset="1" stopColor="#050720" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="heroEdgeLight" x1="170" y1="200" x2="580" y2="520" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4D77FF" />
              <stop offset="0.55" stopColor="#8D65FF" />
              <stop offset="1" stopColor="#20EFDB" />
            </linearGradient>
            <linearGradient id="heroGlaze" x1="350" y1="0" x2="520" y2="580" gradientUnits="userSpaceOnUse">
              <stop stopColor="#53A0FF" stopOpacity="0.68" />
              <stop offset="0.42" stopColor="#442EFF" stopOpacity="0.12" />
              <stop offset="1" stopColor="#00E8D3" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          {/* Urban & Site Datum Grid */}
          <g className={dimClass('datum')}>
            <g opacity="0.28" stroke="#6F8BFE" strokeWidth="0.85">
              <path d="M30 522 384 684 729 510M23 480l358 165 354-178M40 438l340 165 349-180M52 398l329 158 333-164M68 362l312 150 310-151" />
              <path d="M75 345 69 540M142 307l-5 270M210 272l-5 337M279 236l-5 410M346 202l-5 472M413 239l-5 430M482 271l-5 366M551 300l-5 298M619 331l-5 238" />
            </g>
            <path d="M86 496 351 632 719 439" stroke="#6593FF" strokeOpacity="0.65" strokeWidth="1.2" />
            <path d="M149 547 348 649 633 502" stroke="#20EEDD" strokeOpacity="0.55" strokeWidth="1.2" />
            <g stroke="#70B5FF" opacity="0.6">
              <path d="M147 121h66M180 88v66" />
              <circle cx="180" cy="121" r="24" />
              <path d="M614 105h80M654 65v80" />
              <circle cx="654" cy="105" r="29" />
            </g>
            <path d="M570 166h108V78" stroke="#88A8FF" strokeDasharray="3 7" opacity="0.65" />
            <path d="M118 323H52V259" stroke="#88A8FF" strokeDasharray="3 7" opacity="0.65" />
            <circle cx="679" cy="77" r="4" fill="#00ECD8" />
            <circle cx="50" cy="259" r="4" fill="#8460FF" />
          </g>

          {/* Primary Tower Volume */}
          <g className={dimClass('core')}>
            <path d="M224 169 395 87 568 167 399 252Z" fill="url(#heroGlaze)" stroke="#7397FF" strokeWidth="2" />
            <path d="M224 169 399 252 399 533 224 450Z" fill="url(#heroFaceA)" stroke="#5B77FF" strokeWidth="1.5" />
            <path d="M399 252 568 167 568 447 399 533Z" fill="url(#heroFaceB)" stroke="url(#heroEdgeLight)" strokeWidth="2" />
            <path d="M224 169 399 252 568 167" stroke="#839AFF" strokeWidth="2" />
            <path
              d="M224 214 399 297 568 212M224 258 399 341 568 256M224 303 399 386 568 301M224 347 399 431 568 345M224 394 399 477 568 392M224 439 399 522 568 438"
              stroke="#8291FF"
              strokeOpacity="0.58"
            />
            <path
              d="M263 188v280M302 207v280M343 226v280M378 244v280M440 231v281M481 210v281M521 189v280"
              stroke="#92AAFF"
              strokeOpacity="0.4"
            />
            <path d="M399 252 568 167 568 447 399 533Z" stroke="url(#heroEdgeLight)" strokeWidth="2" />
          </g>

          {/* Secondary Pavilion Wings */}
          <g className={dimClass('wings')}>
            <path d="M127 323 220 277 314 324 221 371Z" fill="#5045F4" fillOpacity="0.42" stroke="#7B86FF" />
            <path d="M127 323 221 371V522L127 475Z" fill="#2220A0" fillOpacity="0.65" stroke="#657BFF" />
            <path d="M221 371 314 324V475L221 522Z" fill="#101342" fillOpacity="0.92" stroke="#4D67E9" />
            <path
              d="M127 354 221 402 314 355M127 388 221 434 314 389M127 422 221 470 314 424M127 458 221 505 314 458M173 346V498M268 347V498"
              stroke="#8290FF"
              strokeOpacity="0.55"
            />

            <path d="M483 333 594 278 691 323 578 382Z" fill="#1838A7" fillOpacity="0.62" stroke="#748FFF" />
            <path d="M483 333 578 382V531L483 485Z" fill="#20225F" fillOpacity="0.82" stroke="#6D6BFF" />
            <path d="M578 382 691 323V474L578 531Z" fill="#070E38" stroke="#45C3E6" strokeOpacity="0.85" />
            <path
              d="M483 372 578 419 691 362M483 409 578 456 691 399M483 446 578 492 691 436M527 353v151M622 360v151M660 340v151"
              stroke="#6C95FE"
              strokeOpacity="0.52"
            />
            <path d="M578 382 691 323V474L578 531" stroke="#21E3E7" strokeOpacity="0.8" strokeWidth="2" />
          </g>
        </svg>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between border-t border-indigo-400/15 pt-3 text-xs text-slate-400">
        <span>Spatial Thinking, Reimagined</span>
        <span className="font-mono-tabular">Axonometric Study · 001</span>
      </div>
    </div>
  );
}

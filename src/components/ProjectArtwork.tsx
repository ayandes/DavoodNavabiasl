import { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  variant: ProjectItem['artVariant'];
  className?: string;
}

export function ProjectArtwork({ variant, className = '' }: ProjectArtworkProps) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#0a1033] via-[#070a24] to-[#050718] ${className}`}
    >
      {/* Subtle architectural perspective lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 20%, rgba(77, 119, 255, 0.22), transparent 55%), radial-gradient(circle at 20% 85%, rgba(32, 239, 219, 0.12), transparent 45%)',
        }}
        aria-hidden="true"
      />

      {variant === 'istanbul' && (
        <svg viewBox="0 0 640 360" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M0 280h640" stroke="#4D77FF" strokeOpacity="0.35" />
          <path d="M80 280 180 170h160l80 110" stroke="#6F8BFE" strokeOpacity="0.45" />
          <polygon points="140,245 260,155 440,155 520,245" fill="#1D2E85" fillOpacity="0.45" stroke="#5B77FF" strokeWidth="1.5" />
          <polygon points="190,210 290,125 460,125 495,210" fill="#2A1D8A" fillOpacity="0.55" stroke="#8D65FF" strokeWidth="1.5" />
          <path d="M235 125v155M300 125v155M365 125v155M430 125v155" stroke="#92AAFF" strokeOpacity="0.3" />
          <path d="M120 280h400" stroke="#20EFDB" strokeWidth="2" strokeOpacity="0.8" />
          <circle cx="515" cy="95" r="34" stroke="#20EFDB" strokeOpacity="0.4" strokeDasharray="4 6" />
        </svg>
      )}

      {variant === 'chabahar' && (
        <svg viewBox="0 0 520 340" className="h-full w-full" fill="none" aria-hidden="true">
          <g stroke="#4D77FF" strokeOpacity="0.32">
            <path d="M40 245 260 125 480 245" />
            <path d="M90 270 260 175 430 270" />
            <path d="M140 295 260 225 380 295" />
          </g>
          <polygon points="180,220 260,145 340,220 260,275" fill="#14328A" fillOpacity="0.55" stroke="#20EFDB" strokeWidth="1.5" />
          <polygon points="220,185 260,110 300,185 260,225" fill="#4630C4" fillOpacity="0.55" stroke="#8FA8FF" strokeWidth="1.5" />
          <path d="M260 65v240M70 245h380" stroke="#6F8BFE" strokeOpacity="0.45" strokeDasharray="3 5" />
        </svg>
      )}

      {variant === 'tyumen' && (
        <svg viewBox="0 0 520 340" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M50 260c95-70 185-95 420-30" stroke="#20EFDB" strokeOpacity="0.55" strokeWidth="1.5" />
          <rect x="115" y="135" width="110" height="125" fill="#1B2670" fillOpacity="0.7" stroke="#6D87FF" strokeWidth="1.5" />
          <rect x="240" y="95" width="120" height="165" fill="#32238F" fillOpacity="0.65" stroke="#20EFDB" strokeWidth="1.5" />
          <rect x="375" y="160" width="60" height="100" fill="#111A52" fillOpacity="0.85" stroke="#8291FF" strokeWidth="1.5" />
          <path d="M240 135h120M240 175h120M240 215h120M115 175h110M115 215h110" stroke="#92AAFF" strokeOpacity="0.4" />
        </svg>
      )}

      {variant === 'tis' && (
        <svg viewBox="0 0 520 340" className="h-full w-full" fill="none" aria-hidden="true">
          <g stroke="#5B77FF" strokeWidth="1.4">
            <rect x="95" y="150" width="75" height="115" fill="#162163" fillOpacity="0.75" />
            <rect x="190" y="110" width="85" height="155" fill="#23318A" fillOpacity="0.75" />
            <rect x="295" y="130" width="80" height="135" fill="#2F2282" fillOpacity="0.7" />
            <rect x="390" y="170" width="55" height="95" fill="#101847" fillOpacity="0.85" />
          </g>
          <path d="M75 265h395" stroke="#20EFDB" strokeWidth="1.8" strokeOpacity="0.75" />
          <path d="M132 150v115M232 110v155M335 130v135" stroke="#8EA8FF" strokeOpacity="0.38" />
        </svg>
      )}

      {variant === 'magmat' && (
        <svg viewBox="0 0 520 340" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M25 275 165 180 285 225 415 120 495 190" stroke="#5B77FF" strokeOpacity="0.45" strokeWidth="1.5" />
          <polygon points="150,205 260,140 375,180 265,245" fill="#1D368E" fillOpacity="0.6" stroke="#20EFDB" strokeWidth="1.5" />
          <polygon points="210,165 305,110 400,145 305,200" fill="#462BC2" fillOpacity="0.5" stroke="#8FA8FF" strokeWidth="1.5" />
          <path d="M150 205v55M265 245v30M375 180v65" stroke="#6F8BFE" strokeOpacity="0.6" />
        </svg>
      )}

      {variant === 'luxury' && (
        <svg viewBox="0 0 520 340" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M160 270V85l105-35v220z" fill="#1A2978" fillOpacity="0.75" stroke="#6D87FF" strokeWidth="1.5" />
          <path d="M265 50l100 45v175H265z" fill="#2A1D8A" fillOpacity="0.7" stroke="#20EFDB" strokeWidth="1.5" />
          <path d="M160 125l105-30 100 35M160 165l105-30 100 35M160 205l105-30 100 35M160 245l105-30 100 35" stroke="#9BB2FF" strokeOpacity="0.5" />
          <path d="M100 270h320" stroke="#4D77FF" strokeOpacity="0.65" />
        </svg>
      )}
    </div>
  );
}

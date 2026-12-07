import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Tent, User } from 'lucide-react';
import { SITE_PROFILE } from '../data/trips';

export default function MountainHeroIllustration() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const y = Math.min(window.scrollY, 500);
      setParallax((prev) => ({ ...prev, y }));
    };
    const handleMouse = (e) => {
      if (window.innerWidth < 768) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      setParallax((prev) => ({ ...prev, x }));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden bg-gradient-to-b from-[#D6F4FA] via-[#C8EFF9] to-[#87DBE5] flex items-center">
      {/* Subtle Pale Sky Atmospheric Haze */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(150,255,255,0.45),transparent_55%)]" />

      {/* Animated Drifting Clouds */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="farMountainGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#96E4EE" />
            <stop offset="100%" stopColor="#6ECAD6" />
          </linearGradient>
          <linearGradient id="midMountainGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#58BDCA" />
            <stop offset="100%" stopColor="#3B96A8" />
          </linearGradient>
          <linearGradient id="campHillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#429EAA" />
            <stop offset="100%" stopColor="#266D82" />
          </linearGradient>
          <linearGradient id="tentGlowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE1A8" />
            <stop offset="100%" stopColor="#F27D42" />
          </linearGradient>
        </defs>

        {/* Stars / faint high-altitude sparkles in upper sky */}
        <g fill="#FFFFFF" opacity="0.7">
          <circle cx="920" cy="95" r="1.5" />
          <circle cx="1060" cy="70" r="1.2" />
          <circle cx="1180" cy="120" r="1.8" />
          <circle cx="1290" cy="84" r="1.3" />
          <circle cx="760" cy="115" r="1.4" />
        </g>

        {/* Drifting Clouds Layer */}
        <g className="animate-cloud-slow" opacity="0.65">
          <path
            d="M140 165 C155 142 190 140 210 156 C228 134 268 138 282 162 C302 162 315 178 308 192 L130 192 C118 182 126 168 140 165 Z"
            fill="#FFFFFF"
          />
          <path
            d="M840 140 C860 118 898 118 918 136 C936 122 965 128 972 148 L825 148 C822 142 830 138 840 140 Z"
            fill="#FFFFFF"
            opacity="0.7"
          />
        </g>
        <g className="animate-cloud-reverse" opacity="0.55">
          <path
            d="M520 120 C538 98 575 100 592 118 C610 105 638 112 644 130 L505 130 C502 124 510 118 520 120 Z"
            fill="#FFFFFF"
          />
          <path
            d="M1110 190 C1126 172 1158 172 1175 188 C1194 176 1222 182 1228 198 L1098 198 C1095 193 1102 188 1110 190 Z"
            fill="#FFFFFF"
            opacity="0.65"
          />
        </g>

        {/* Gliding Birds Over Ridges */}
        <g
          className="animate-bird-glide"
          fill="none"
          stroke="#2E7D8B"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M770 250 Q780 241 790 250 Q800 241 810 250" />
          <path d="M835 275 Q842 268 850 275 Q858 268 866 275" />
          <path d="M1070 220 Q1080 211 1090 220 Q1100 211 1110 220" />
          <path d="M1130 242 Q1137 235 1144 242 Q1151 235 1158 242" />
        </g>

        {/* Layer 1: Distant Tall Himalayan Peaks (Gentle Parallax) */}
        <g
          style={{
            transform: `translate(${parallax.x * 0.25}px, ${parallax.y * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          <path
            d="M0 490 L130 430 L270 465 L440 385 L590 430 L740 320 L860 355 L1020 230 L1150 265 L1290 120 L1440 165 L1440 720 L0 720 Z"
            fill="url(#farMountainGrad)"
          />
        </g>

        {/* Layer 2: Mid-Range Mountain Ridges & Pale Cyan Valley Mist */}
        <g
          style={{
            transform: `translate(${parallax.x * 0.45}px, ${parallax.y * 0.14}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          <path
            d="M0 535 Q180 465 360 510 T710 470 T1060 445 T1440 410 L1440 720 L0 720 Z"
            fill="#96FFFF"
            opacity="0.45"
          />
          <path
            d="M0 555 C160 500 320 515 470 550 C630 585 790 500 960 485 C1150 470 1300 505 1440 465 L1440 720 L0 720 Z"
            fill="url(#midMountainGrad)"
          />
        </g>

        {/* Layer 3: Campsite Hill Slope (Mountain Blue / Teal) */}
        <g
          style={{
            transform: `translate(${parallax.x * 0.7}px, ${parallax.y * 0.18}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          <path
            d="M0 600 Q340 535 720 575 T1440 530 L1440 720 L0 720 Z"
            fill="url(#campHillGrad)"
          />

          {/* Grass Tufts Around Campsite */}
          <path
            d="M660 595 L666 575 L672 595 L680 572 L686 595 M1180 575 L1187 554 L1194 575 L1202 558 L1208 575"
            stroke="#246375"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Small Campfire Beside Tent */}
          <g transform="translate(765, 582)">
            <ellipse cx="0" cy="14" rx="18" ry="5" fill="#0B2347" opacity="0.4" />
            <path d="M-10 13 L10 7 M-9 7 L10 13" stroke="#0B2347" strokeWidth="3.5" strokeLinecap="round" />
            <path
              className="animate-tent-glow"
              d="M0 -8 C7 0 9 7 0 11 C-9 7 -7 0 0 -8 Z"
              fill="#F27D42"
            />
            <path
              className="animate-tent-glow"
              d="M0 -2 C4 2 4 7 0 9 C-4 7 -4 2 0 -2 Z"
              fill="#FFE1A8"
            />
          </g>

          {/* BURNT ORANGE A-FRAME CAMPING TENT (#F27D42) */}
          <g transform="translate(830, 392)">
            {/* Ground shadow */}
            <ellipse cx="155" cy="195" rx="175" ry="14" fill="#0B2347" opacity="0.22" />

            {/* Guy lines & dark navy tent stakes */}
            <line x1="18" y1="182" x2="-12" y2="195" stroke="#0B2347" strokeWidth="2.5" />
            <line x1="295" y1="176" x2="328" y2="190" stroke="#0B2347" strokeWidth="2.5" />
            <line x1="-14" y1="176" x2="-10" y2="198" stroke="#0B2347" strokeWidth="5" strokeLinecap="round" />
            <line x1="330" y1="172" x2="326" y2="193" stroke="#0B2347" strokeWidth="5" strokeLinecap="round" />

            {/* Tent side body (shaded burnt orange) */}
            <polygon points="90,8 228,4 304,178 164,190" fill="#DC652B" />

            {/* Tent front A-frame face (signature Burnt Orange #F27D42) */}
            <polygon points="90,8 164,190 12,184" fill="#F27D42" />

            {/* Ridge seam */}
            <line x1="90" y1="8" x2="228" y2="4" stroke="#F8A173" strokeWidth="3" strokeLinecap="round" />

            {/* Warm glowing tent doorway */}
            <polygon points="90,62 128,187 52,185" fill="#0B2347" />
            <polygon
              className="animate-tent-glow"
              points="90,74 118,186 62,185"
              fill="url(#tentGlowGrad)"
              opacity="0.82"
            />
            {/* Rolled-back tent flap */}
            <polygon points="90,62 52,185 36,184" fill="#C4531E" />
          </g>
        </g>

        {/* Layer 4: Foreground Deep Navy Silhouetted Hills & Alpine Pine Shrubs (#0B2347) */}
        <g
          style={{
            transform: `translate(${parallax.x * 1.0}px, ${parallax.y * 0.22}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          <path
            d="M0 570
               C45 552 65 568 88 548
               C108 532 132 544 152 562
               C175 540 202 542 224 565
               C252 544 275 554 305 574
               C340 558 378 575 420 595
               C560 645 780 658 980 626
               C1160 596 1310 562 1440 582
               L1440 720 L0 720 Z"
            fill="#0B2347"
          />
          {/* Subtle foreground grass/pine silhouettes on left ridge */}
          <path
            d="M55 562 L65 524 L75 562 M112 554 L126 508 L140 554 M200 564 L212 526 L224 564 M280 574 L290 542 L300 574"
            fill="#0B2347"
          />
        </g>
      </svg>

      {/* Foreground Left Editorial Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-20 lg:py-28">
        <div className="max-w-xl space-y-6 reveal-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-navy-900/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyanlight shadow-sm">
            <Tent className="h-3.5 w-3.5 text-burnt-500" />
            <span>Personal Travel Journal • Himalayas &amp; Beyond</span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold text-navy-900 leading-[1.03]">
            {SITE_PROFILE.heroHeading}
          </h1>

          <p className="text-base sm:text-xl font-medium text-navy-900/85 leading-relaxed max-w-lg">
            {SITE_PROFILE.heroTagline}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/journeys"
              className="inline-flex items-center gap-2.5 rounded-md bg-burnt-500 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_24px_rgba(242,125,66,0.35)] transition-all duration-200 hover:bg-burnt-600 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Explore My Journeys</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-md border-2 border-navy-900/25 bg-white/75 backdrop-blur-sm px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-navy-900 transition-all duration-200 hover:bg-navy-900 hover:text-white hover:border-navy-900 whitespace-nowrap"
            >
              <User className="h-3.5 w-3.5" />
              <span>A Little About Me</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

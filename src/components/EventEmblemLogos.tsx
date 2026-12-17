import { useState } from 'react';
import { ENDURANCE_ARENA_LOGOS, type EnduranceArenaLogo } from '../data/coachData';

function ArenaVectorMark({
  id,
  active,
}: {
  id: EnduranceArenaLogo['id'];
  active: boolean;
}) {
  const accentStroke = active ? '#C5F36A' : '#090A0A';
  const mutedFill = active ? '#EDEBE5' : '#4B4E4B';

  switch (id) {
    case 'hyrox':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Bold angular HYROX race gate mark + wordmark */}
          <path
            d="M8 10H16V24H28V10H36V46H28V31H16V46H8V10Z"
            fill="currentColor"
          />
          <path
            d="M42 10L53 28L42 46H51L57.5 34.5L64 46H73L62 28L73 10H64L57.5 21.5L51 10H42Z"
            fill={accentStroke}
          />
          <text
            x="80"
            y="36"
            fill="currentColor"
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="28"
            letterSpacing="3"
          >
            HYROX
          </text>
          <rect x="80" y="42" width="84" height="2" fill={accentStroke} />
        </svg>
      );

    case 'ironman':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Stylized M-dot athletic emblem + IRONMAN display wordmark */}
          <circle cx="29" cy="12" r="5" fill={accentStroke} />
          <path
            d="M10 46L17 20H25L29 31L33 20H41L48 46H40L36.5 31L29 44L21.5 31L18 46H10Z"
            fill="currentColor"
          />
          <text
            x="56"
            y="33"
            fill="currentColor"
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="25"
            letterSpacing="2.2"
          >
            IRONMAN
          </text>
          <text
            x="56"
            y="45"
            fill={mutedFill}
            fontFamily="'Manrope', sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="2.4"
          >
            70.3 · 140.6
          </text>
        </svg>
      );

    case 'soul':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Minimalist concentric breath & horizon crest + SOUL editorial serif wordmark */}
          <circle cx="24" cy="28" r="16" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="24" cy="28" r="8" fill="none" stroke={accentStroke} strokeWidth="2.2" />
          <line x1="8" y1="28" x2="40" y2="28" stroke="currentColor" strokeWidth="1.5" />
          <text
            x="50"
            y="34"
            fill="currentColor"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="29"
            fontWeight="700"
            letterSpacing="4.5"
          >
            SOUL
          </text>
          <text
            x="51"
            y="46"
            fill={mutedFill}
            fontFamily="'Manrope', sans-serif"
            fontSize="8"
            fontWeight="700"
            letterSpacing="2.4"
          >
            ENDURANCE COLLECTIVE
          </text>
        </svg>
      );

    case 'trekking':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Sharp Himalayan double peak contour + TREKKING wordmark */}
          <path
            d="M6 42L21 15L31 30L39 19L52 42H6Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />
          <path
            d="M15 42L27 24L39 42"
            fill="none"
            stroke={accentStroke}
            strokeWidth="2.2"
          />
          <text
            x="60"
            y="33"
            fill="currentColor"
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="25"
            letterSpacing="2.4"
          >
            TREKKING
          </text>
          <text
            x="60"
            y="45"
            fill={mutedFill}
            fontFamily="'Manrope', sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.8"
          >
            EBC 5,364M · ALPINE
          </text>
        </svg>
      );

    case 'marathon':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Dual pace lane vectors + 42.2 KM MARATHON */}
          <path d="M8 16H42L36 24H8V16Z" fill="currentColor" />
          <path d="M8 29H48L42 37H8V29Z" fill={accentStroke} />
          <text
            x="56"
            y="32"
            fill="currentColor"
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="24"
            letterSpacing="2"
          >
            MARATHON
          </text>
          <text
            x="56"
            y="44"
            fill={mutedFill}
            fontFamily="'Manrope', sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="2.2"
          >
            42.2 KM · 21.1 KM
          </text>
        </svg>
      );

    case 'trail':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Topographic contour rings + TRAIL ULTRA */}
          <ellipse
            cx="26"
            cy="28"
            rx="18"
            ry="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <ellipse
            cx="26"
            cy="28"
            rx="11"
            ry="7.5"
            fill="none"
            stroke={accentStroke}
            strokeWidth="2"
          />
          <circle cx="26" cy="28" r="2.5" fill="currentColor" />
          <text
            x="54"
            y="32"
            fill="currentColor"
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="23"
            letterSpacing="2"
          >
            TRAIL ULTRA
          </text>
          <text
            x="54"
            y="44"
            fill={mutedFill}
            fontFamily="'Manrope', sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.8"
          >
            VERTICAL ENDURANCE
          </text>
        </svg>
      );

    case 'kukkiwon':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Octagonal Taekwondo crest + KUKKIWON */}
          <polygon
            points="18,10 34,10 44,20 44,36 34,46 18,46 8,36 8,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect x="20" y="21" width="12" height="14" fill={accentStroke} />
          <text
            x="54"
            y="32"
            fill="currentColor"
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="24"
            letterSpacing="2.2"
          >
            KUKKIWON
          </text>
          <text
            x="54"
            y="44"
            fill={mutedFill}
            fontFamily="'Manrope', sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.8"
          >
            1ST DAN BLACK BELT
          </text>
        </svg>
      );

    case 'openwater':
      return (
        <svg viewBox="0 0 180 56" className="h-11 w-auto" aria-hidden="true">
          {/* Triple hydrodynamic wave lines + OPEN WATER */}
          <path
            d="M8 20C14 14 20 14 26 20C32 26 38 26 44 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <path
            d="M8 29C14 23 20 23 26 29C32 35 38 35 44 29"
            fill="none"
            stroke={accentStroke}
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <path
            d="M8 38C14 32 20 32 26 38C32 44 38 44 44 38"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <text
            x="54"
            y="32"
            fill="currentColor"
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="23"
            letterSpacing="2"
          >
            OPEN WATER
          </text>
          <text
            x="54"
            y="44"
            fill={mutedFill}
            fontFamily="'Manrope', sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.8"
          >
            TRIATHLON SWIM LEG
          </text>
        </svg>
      );
  }
}

export default function EventEmblemLogos() {
  const [selectedId, setSelectedId] = useState<EnduranceArenaLogo['id']>('hyrox');
  const activeArena =
    ENDURANCE_ARENA_LOGOS.find((item) => item.id === selectedId) ?? ENDURANCE_ARENA_LOGOS[0];

  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
        <h3 className="text-xs font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
          Endurance Arenas, Formats &amp; Discipline Marks
        </h3>
        <span className="text-xs font-medium text-[#4B4E4B] tabular-nums">
          {ENDURANCE_ARENA_LOGOS.length} Core Standards
        </span>
      </div>

      {/* Interactive 4x2 Hairline Emblem Grid */}
      <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 sm:grid-cols-2 lg:grid-cols-4">
        {ENDURANCE_ARENA_LOGOS.map((arena) => {
          const isActive = arena.id === selectedId;
          return (
            <button
              key={arena.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedId(arena.id)}
              className={`group flex flex-col justify-between p-6 text-left transition-colors ${
                isActive
                  ? 'bg-[#090A0A] text-white'
                  : 'bg-[#F7F6F2] text-[#090A0A] hover:bg-white'
              }`}
            >
              <div className="flex w-full items-start justify-between gap-3">
                <span
                  className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
                    isActive ? 'text-[#C5F36A]' : 'text-[#4B4E4B]'
                  }`}
                >
                  {arena.category}
                </span>
              </div>

              <div className="my-5 overflow-hidden">
                <ArenaVectorMark id={arena.id} active={isActive} />
              </div>

              <p
                className={`text-xs font-medium ${
                  isActive ? 'text-[#EDEBE5]' : 'text-[#4B4E4B]'
                }`}
              >
                {arena.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Arena Preparation Summary Strip */}
      <div className="mt-4 flex flex-col justify-between gap-4 border border-black/12 bg-[#F7F6F2] px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#090A0A] uppercase">
            {activeArena.name} · {activeArena.subtitle}
          </p>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4B4E4B]">
            {activeArena.standardSummary}
          </p>
        </div>
        <span className="shrink-0 text-[11px] font-bold tracking-[0.14em] text-[#4B4E4B] uppercase">
          Coaching Standard · Interactive Marks
        </span>
      </div>
    </div>
  );
}

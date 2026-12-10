interface LaurelWreathProps {
  year: string;
  title: string;
  subtitle: string;
  darkSurface?: boolean;
}

export default function LaurelWreath({
  year,
  title,
  subtitle,
  darkSurface = false,
}: LaurelWreathProps) {
  const strokeColor = darkSurface ? '#C8F31D' : '#111312';
  const textPrimary = darkSurface ? 'text-[#F4F5F2]' : 'text-[#111312]';
  const textMuted = darkSurface ? 'text-[#8C9688]' : 'text-[#525C4F]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="26"
        height="42"
        viewBox="0 0 26 42"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M17 38C9 32 6 22 9 10"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M13 33C9 33 6 30 7 27C10 27 12 30 13 33Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <path
          d="M10 26C6 25 4 21 6 18C9 19 10 22 10 26Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <path
          d="M9 18C5 16 4 12 7 9C9 11 10 14 9 18Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <path
          d="M11 10C9 7 10 4 13 3C14 6 13 8 11 10Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
      </svg>

      <div className="text-center leading-tight">
        <p className={`font-mono text-[9px] tracking-[0.16em] uppercase ${textMuted}`}>
          {subtitle}
        </p>
        <p className={`font-athletic text-sm font-bold tracking-wide uppercase ${textPrimary}`}>
          {title}
        </p>
        <p
          className={`font-mono text-[10px] font-semibold tabular-nums ${
            darkSurface ? 'text-[#C8F31D]' : 'text-[#2D4A22]'
          }`}
        >
          {year}
        </p>
      </div>

      <svg
        width="26"
        height="42"
        viewBox="0 0 26 42"
        fill="none"
        aria-hidden="true"
        className="shrink-0 -scale-x-100"
      >
        <path
          d="M17 38C9 32 6 22 9 10"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M13 33C9 33 6 30 7 27C10 27 12 30 13 33Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <path
          d="M10 26C6 25 4 21 6 18C9 19 10 22 10 26Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <path
          d="M9 18C5 16 4 12 7 9C9 11 10 14 9 18Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <path
          d="M11 10C9 7 10 4 13 3C14 6 13 8 11 10Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
      </svg>
    </div>
  );
}

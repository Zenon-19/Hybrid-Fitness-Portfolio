import { useStudio } from '../context/StudioContext';

interface BrandMarkProps {
  size?: 'sm' | 'md';
}

export default function BrandMark({ size = 'sm' }: BrandMarkProps) {
  const { studio } = useStudio();
  const dimClass = size === 'md' ? 'h-9 w-9' : 'h-7 w-7';

  if (studio.brandLogoUrl) {
    return (
      <img
        src={studio.brandLogoUrl}
        alt="Suraj Kanojiya Brand Logo"
        className={`${dimClass} shrink-0 border border-black/15 bg-white object-contain p-0.5`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={`${dimClass} shrink-0`}
      fill="none"
    >
      <rect x="1" y="1" width="34" height="34" fill="#111312" />
      <path d="M8 26L15.5 11L21 20L24.5 14.5L28 26H8Z" fill="#C8F31D" />
      <line x1="8" y1="9.5" x2="28" y2="9.5" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

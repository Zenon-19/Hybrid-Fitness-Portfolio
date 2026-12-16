interface BrandMarkProps {
  size?: 'sm' | 'md';
}

export default function BrandMark({ size = 'sm' }: BrandMarkProps) {
  const dimClass = size === 'md' ? 'h-9 w-9' : 'h-7 w-7';

  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={`${dimClass} shrink-0`}
      fill="none"
    >
      <rect x="0.75" y="0.75" width="34.5" height="34.5" fill="#090A0A" />
      <path d="M8 26.5L15.5 11.5L21 20L24.5 14.5L28 26.5H8Z" fill="#C5F36A" />
      <line x1="8" y1="8.5" x2="28" y2="8.5" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { ATHLETE_PROFILE, type PageId } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'training', label: 'Training' },
  { id: 'events', label: 'Events' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-black/12 bg-[#EDEBE5] text-[#0F100F]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-black/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display-athletic text-3xl tracking-[0.04em] text-[#0F100F] uppercase">
              {ATHLETE_PROFILE.fullName}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#555853] uppercase">
              {ATHLETE_PROFILE.identityLine}
            </p>
            <p className="font-editorial-serif mt-6 max-w-md text-2xl leading-snug italic text-[#1D1F1D]">
              &ldquo;{ATHLETE_PROFILE.philosophyQuote}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#555853] uppercase">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="text-[#1D1F1D] transition-colors hover:text-[#555853] hover:underline"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#555853] uppercase">
                Social
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={ATHLETE_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0F100F] underline-offset-4 hover:underline"
                  >
                    Instagram ({ATHLETE_PROFILE.instagramHandle})
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#555853] uppercase">
                Contact
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#1D1F1D]">
                <li>
                  <a
                    href={`mailto:${ATHLETE_PROFILE.email}`}
                    className="break-all text-[#0F100F] underline-offset-4 hover:underline"
                  >
                    {ATHLETE_PROFILE.email}
                  </a>
                </li>
                <li className="pt-1 text-xs text-[#555853]">{ATHLETE_PROFILE.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-[#555853] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {ATHLETE_PROFILE.fullName}. Personal Athlete Portfolio.
          </p>
          <p>Disciplines: Hybrid Fitness · Running · Strength · Trekking</p>
        </div>
      </div>
    </footer>
  );
}

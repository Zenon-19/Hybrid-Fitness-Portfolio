import { ArrowUpRight } from 'lucide-react';
import { COACH_PROFILE, CONTACT_CONFIG, type PageId } from '../data/coachData';
import BrandMark from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'performance', label: 'Performance' },
  { id: 'racing', label: 'Racing' },
  { id: 'training', label: 'Training' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-black/12 bg-[#EDEBE5] text-[#090A0A]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-black/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <BrandMark size="md" />
              <div>
                <p className="font-display-athletic text-2xl tracking-[0.04em] text-[#090A0A] uppercase">
                  {COACH_PROFILE.fullName}
                </p>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                  {COACH_PROFILE.brandDirection} · {COACH_PROFILE.brandTagline}
                </p>
              </div>
            </div>

            <p className="font-editorial-serif mt-6 max-w-md text-2xl leading-snug italic text-[#171919]">
              &ldquo;{COACH_PROFILE.philosophyQuote}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="text-[#171919] transition-colors hover:text-[#4B4E4B] hover:underline"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={CONTACT_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#090A0A] underline-offset-4 hover:underline"
                  >
                    Instagram (@try_to_stay_fit)
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#090A0A] underline-offset-4 hover:underline"
                  >
                    WhatsApp Direct
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4B4E4B] uppercase">
                Direct Contact
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#171919]">
                <li>
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="break-all text-[#090A0A] underline-offset-4 hover:underline"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT_CONFIG.phoneDisplay.replace(/[^\d+]/g, '')}`}
                    className="tabular-nums text-[#090A0A] underline-offset-4 hover:underline"
                  >
                    {CONTACT_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="pt-1 text-xs text-[#4B4E4B]">{COACH_PROFILE.locationFull}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-[#4B4E4B] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COACH_PROFILE.fullName}. All rights reserved.
          </p>
          <p>
            Location maps powered by Google Maps ·{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#090A0A]"
            >
              Terms
            </a>{' '}
            &amp;{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#090A0A]"
            >
              Privacy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Download, MapPin, Sliders } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { COACH_PROFILE, CONTACT_CONFIG, type PageId } from '../data/coachData';
import BrandMark from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { studio, openStudioManager } = useStudio();
  const channels = studio.channels;

  const activeEmail = channels.email ?? CONTACT_CONFIG.email;
  const activePhone = channels.phoneDisplay ?? channels.whatsappNumber ?? CONTACT_CONFIG.phoneDisplay;
  const activeInstagram = channels.instagram ?? CONTACT_CONFIG.socials.instagram;
  const activeFacebook = channels.facebook ?? CONTACT_CONFIG.socials.facebook;
  const activeYoutube = channels.youtube ?? CONTACT_CONFIG.socials.youtube;

  return (
    <footer className="border-t border-black/10 bg-[#F6F7F4] text-[#525C4F]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 text-left transition-opacity hover:opacity-85"
            >
              <BrandMark size="md" />
              <span className="font-athletic text-2xl font-extrabold tracking-[0.14em] text-[#111312] uppercase">
                {COACH_PROFILE.fullName}
              </span>
            </button>
            <p className="mt-2 font-mono text-xs font-semibold tracking-wider text-[#2D4A22] uppercase">
              {COACH_PROFILE.brandTitle}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#525C4F]">
              Certified Personal Trainer, Sports Nutrition specialist, Kukkiwon 1st Dan Black Belt,
              and National Medalist coaching clients aged 10+ in New Delhi and online.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#111312]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2D4A22]" aria-hidden="true" />
              <span>{CONTACT_CONFIG.addressFull}</span>
            </div>

            {(activeEmail || activePhone || activeInstagram || activeFacebook || activeYoutube) && (
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#111312]">
                {activePhone && <span>{activePhone}</span>}
                {activeEmail && (
                  <a href={`mailto:${activeEmail}`} className="underline hover:text-[#2D4A22]">
                    {activeEmail}
                  </a>
                )}
                {activeInstagram && (
                  <a
                    href={activeInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#2D4A22]"
                  >
                    Instagram
                  </a>
                )}
                {activeFacebook && (
                  <a
                    href={activeFacebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#2D4A22]"
                  >
                    Facebook
                  </a>
                )}
                {activeYoutube && (
                  <a
                    href={activeYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#2D4A22]"
                  >
                    YouTube
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111312] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Coach'],
                  ['achievements', 'Achievements'],
                  ['coaching', 'Coaching Services'],
                  ['certifications', 'Certifications'],
                  ['contact', 'Book a Session'],
                ] as const
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="transition-colors hover:text-[#111312]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111312] uppercase">
              Credentials &amp; Coach Studio
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={COACH_PROFILE.originalPdfPath}
                download="Suraj-Kanojiya-Verified-Certificates.pdf"
                className="inline-flex w-full items-center justify-center gap-2 border border-black/15 bg-white px-4 py-2.5 text-xs font-bold tracking-wider text-[#111312] uppercase transition-colors hover:border-[#111312] hover:bg-[#C8F31D] sm:w-auto"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Verified Certificates (PDF)
              </a>

              <div>
                <button
                  type="button"
                  onClick={() => openStudioManager('enquiries')}
                  className="inline-flex items-center gap-2 border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold tracking-wider text-[#111312] uppercase transition-colors hover:border-black"
                >
                  <Sliders className="h-3.5 w-3.5 text-[#2D4A22]" aria-hidden="true" />
                  Manage Photos, Links &amp; Enquiries
                </button>
              </div>

              <p className="text-xs leading-relaxed text-[#525C4F]">
                Interactive studio area map integrates Google Maps Platform features, subject to{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#111312]"
                >
                  Google Maps End User Terms
                </a>{' '}
                and{' '}
                <a
                  href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#111312]"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-black/10 pt-6 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COACH_PROFILE.fullName} · Hybrid Fitness Coach. All rights
            reserved.
          </p>
          <p className="font-mono text-[11px] uppercase">
            Safdarjung Enclave · New Delhi 110029 · India
          </p>
        </div>
      </div>
    </footer>
  );
}

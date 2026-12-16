import { EDITORIAL_IMAGES } from '../data/coachData';
import JournalSection from './JournalSection';

const FIELD_FRAMES = [
  {
    id: 'frame-portrait',
    src: EDITORIAL_IMAGES.athletePortrait,
    tag: 'Athlete Portrait',
    caption: 'Suraj Kanojiya — Endurance Athlete & Hybrid Performance Coach, New Delhi',
  },
  {
    id: 'frame-conditioning',
    src: EDITORIAL_IMAGES.athleteGymConditioning,
    tag: 'Conditioning',
    caption: 'Strength & Combat Conditioning Floor — New Delhi',
  },
  {
    id: 'frame-strength',
    src: EDITORIAL_IMAGES.athleteGymStrength,
    tag: 'Strength Floor',
    caption: 'Foundational Barbell Strength Session',
  },
];

export default function JournalView() {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#090A0A]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            Journal · Field Notes &amp; Essays
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#090A0A] uppercase sm:text-7xl lg:text-8xl">
            Behind The Performance.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4B4E4B] sm:text-lg">
            Reflections from high-altitude Khumbu ridges, competitive combat years, and daily
            evidence-led endurance fueling.
          </p>
        </div>
      </section>

      <JournalSection showViewAllButton={false} />

      {/* Field & Floor Frames */}
      <section className="border-t border-black/10 bg-white py-20 text-[#090A0A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-black/12 pb-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
              Photographic Archive
            </p>
            <h2 className="font-display-athletic mt-2 text-4xl text-[#090A0A] uppercase sm:text-5xl">
              Field &amp; Floor Frames.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FIELD_FRAMES.map((item) => (
              <figure key={item.id} className="border border-black/12 bg-[#F7F6F2]">
                <div className="aspect-[4/3] overflow-hidden bg-[#EDEBE5]">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale contrast-115 transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#4B4E4B] uppercase">
                    {item.tag}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#090A0A]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

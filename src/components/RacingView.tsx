import RaceCalendarSection from './RaceCalendarSection';

export default function RacingView() {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#090A0A]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#4B4E4B] uppercase">
            Racing · Arenas &amp; Career Honours
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#090A0A] uppercase sm:text-7xl lg:text-8xl">
            Arenas &amp; Career Honours.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4B4E4B] sm:text-lg">
            Endurance formats spanning HYROX, Ironman, alpine trekking, and marathon racing alongside
            thirteen years of competitive Taekwondo podiums and Himalayan altitude milestones.
          </p>
        </div>
      </section>

      <RaceCalendarSection />
    </div>
  );
}

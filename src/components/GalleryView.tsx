import GallerySection from './GallerySection';

export default function GalleryView() {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#0F100F]">
      <section className="editorial-grid-light border-b border-black/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
            Gallery · Visual Journal
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#0F100F] uppercase sm:text-7xl lg:text-8xl">
            Athlete Photography.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555853] sm:text-lg">
            Moments across gym conditioning floors, dawn road runs, and Himalayan trekking trails.
            Filter by discipline or select any frame to open the full-screen viewer.
          </p>
        </div>
      </section>

      <GallerySection variant="standalone" />
    </div>
  );
}


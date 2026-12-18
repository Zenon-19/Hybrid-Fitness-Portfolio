import CertificatesSection from './CertificatesSection';

export default function CertificatesView() {
  return (
    <div className="bg-[#F7F6F2] pt-16 text-[#0F100F]">
      <section className="editorial-grid-light border-b border-black/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#555853] uppercase">
            Certificates &amp; Achievements
          </p>
          <h1 className="font-display-athletic mt-3 text-6xl leading-[0.9] text-[#0F100F] uppercase sm:text-7xl lg:text-8xl">
            Verified Credentials.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555853] sm:text-lg">
            Complete archive of supplied qualifications, national and state Taekwondo tournament
            records, and Everest Region expedition certification.
          </p>
        </div>
      </section>

      <CertificatesSection surface="white" />
    </div>
  );
}

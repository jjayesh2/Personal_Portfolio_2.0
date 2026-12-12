import { CertificatesSection } from '../components/sections/CertificatesSection';

export function CertificatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8">
        <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
          CREDENTIALS // VERIFICATION ARCHIVE
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#f4eff1] uppercase sm:text-4xl">
          Certificates
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b3a6ab] sm:text-base">
          Technical certifications, hackathon participation records, and bootcamp completions. Click
          any entry to open the viewer.
        </p>
      </header>

      <CertificatesSection headingLevel="h2" />
    </div>
  );
}

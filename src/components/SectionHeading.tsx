const SectionHeading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="space-y-3 text-center md:space-y-4">
    <p className="text-sm uppercase tracking-[0.32em] text-gold/90">{subtitle}</p>
    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
  </div>
);

export default SectionHeading;

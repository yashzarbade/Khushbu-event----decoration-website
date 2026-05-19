const FloatingCta = () => (
  <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
    <a
      href="https://wa.me/919424494604"
      className="flex min-w-[56px] items-center justify-center rounded-full bg-[#25d366] px-4 py-3 text-sm font-semibold text-brand-900 shadow-glow transition hover:bg-[#1ebe57]"
      aria-label="WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      WhatsApp
    </a>
    <a
      href="tel:+919424494604"
      className="flex min-w-[56px] items-center justify-center rounded-full bg-white px-4 py-3 text-sm font-semibold text-brand-900 shadow-glow transition hover:bg-white/90"
      aria-label="Call"
    >
      Call
    </a>
  </div>
);

export default FloatingCta;

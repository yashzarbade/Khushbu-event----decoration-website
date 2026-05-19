import { motion } from 'framer-motion';
import { heroHighlights, services, whatsappLink } from '../data';

const Home = () => (
  <div className="relative overflow-hidden">
    <section className="relative min-h-[85vh] overflow-hidden bg-brand-900 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/birthday.webp')" }}
      />
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 hidden h-full w-full object-cover opacity-30 md:block"
        src="/videos/bridal-entry-video.mp4"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-brand-900/95" />
      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-8">
          <p className="inline-flex rounded-full border border-gold/20 bg-black/40 px-4 py-2 text-sm uppercase tracking-[0.3em] text-gold shadow-lg shadow-black/20">
            Premium event decoration in Multai
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Turning your special moments into beautiful memories
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
            Elegant wedding, birthday, baby shower and home event decoration with fast mobile booking and WhatsApp support.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink}
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-brand-900 transition hover:bg-yellow-300"
            >
              Book via WhatsApp
            </a>
            <a
              href="/gallery"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-gold hover:text-gold"
            >
              View Gallery
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {heroHighlights.map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/85 shadow-glow"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-brand-800/70 p-6 shadow-glow sm:p-10">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Services spotlight</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Beautiful setups for every celebration</h2>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
            From birthdays to weddings and surprise room decor, every package is designed to feel premium, photo-ready, and stress-free.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article key={service.title} className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 shadow-lg shadow-black/15">
              <img src={service.image} alt={service.title} loading="lazy" className="h-52 w-full object-cover" />
              <div className="space-y-3 p-5">
                <div>
                  <p className="text-lg font-semibold text-white">{service.title}</p>
                  <p className="text-sm text-white/70">{service.description}</p>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm text-gold">
                  <span>{service.price}</span>
                  <a
                    href="/booking"
                    className="rounded-full bg-white px-4 py-2 text-brand-900 transition hover:bg-white/90"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-brand-800/60 p-6 shadow-glow sm:p-10 md:grid-cols-3">
        <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Quick booking</p>
          <h3 className="mt-4 text-xl font-semibold text-white">Fast WhatsApp inquiry</h3>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Start your booking instantly with a pre-filled WhatsApp message for event details and dates.
          </p>
        </div>
        <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Mobile-first</p>
          <h3 className="mt-4 text-xl font-semibold text-white">Optimized for phones</h3>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Thumb-friendly buttons, fast loading visuals, and a layout built to perform on slower connections.
          </p>
        </div>
        <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Premium feel</p>
          <h3 className="mt-4 text-xl font-semibold text-white">Luxury decor experience</h3>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Elegant styling, curated packages, and a visual identity designed to feel premium and modern.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export default Home;

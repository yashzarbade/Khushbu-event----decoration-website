import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { packages } from '../data';

const Packages = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeading title="Packages" subtitle="Affordable luxury" />
    <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-7 text-white/70 sm:text-base">
      Choose the package that matches your event style. Each plan is designed for mobile-friendly browsing and easy booking.
    </p>
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {packages.map((item) => (
        <motion.article
          key={item.title}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.2 }}
          className="rounded-[2rem] border border-white/10 bg-brand-800/80 p-6 shadow-glow"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gold">{item.title}</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">{item.price}</h2>
          <ul className="mt-6 space-y-3 text-sm leading-7 text-white/80">
            {item.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[0.65rem] font-bold text-brand-900">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href="/booking"
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-brand-900 transition hover:bg-yellow-300"
          >
            Select Package
          </a>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Packages;

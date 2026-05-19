import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { services } from '../data';

const Services = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeading title="Decor services for every occasion" subtitle="Our offerings" />
    <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-7 text-white/70 sm:text-base">
      Complete décor solutions for weddings, birthday parties, baby showers, corporate events and at-home celebrations with a premium look and reliable delivery.
    </p>
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <motion.article
          key={service.title}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-brand-800/80 shadow-glow"
        >
          <img src={service.image} alt={service.title} loading="lazy" className="h-64 w-full object-cover" />
          <div className="p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">{service.title}</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{service.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">{service.description}</p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="rounded-full bg-white/5 px-4 py-2 text-sm text-gold">{service.price}</span>
              <a href="/booking" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-brand-900 transition hover:bg-yellow-300">
                Book Now
              </a>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Services;

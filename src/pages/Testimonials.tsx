import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { testimonials } from '../data';

const Testimonials = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeading title="Testimonials" subtitle="Happy clients" />
    <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-7 text-white/70 sm:text-base">
      Real feedback from customers who trusted Khushbu Event & Decoration for their most important celebrations.
    </p>
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {testimonials.map((item, index) => (
        <motion.article
          key={item.name}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.35 }}
          className="rounded-[2rem] border border-white/10 bg-black/30 p-6 shadow-glow"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gold">{item.event}</p>
          <p className="mt-4 text-lg font-semibold text-white">{item.name}</p>
          <p className="mt-4 text-sm leading-7 text-white/70">“{item.note}”</p>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Testimonials;

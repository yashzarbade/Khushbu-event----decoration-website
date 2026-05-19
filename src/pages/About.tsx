import SectionHeading from '../components/SectionHeading';
import { locationText, phoneNumber, whatsappLink } from '../data';

const About = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeading title="About Us" subtitle="Meet Lokesh" />
    <div className="mt-12 grid gap-10 lg:grid-cols-2 xl:gap-16">
      <div className="space-y-6 rounded-[2rem] border border-white/10 bg-brand-800/80 p-8 shadow-glow">
        <p className="text-sm uppercase tracking-[0.3em] text-gold">Our story</p>
        <h2 className="text-3xl font-semibold text-white">Crafting premium decor experiences in Multai</h2>
        <p className="text-sm leading-7 text-white/75">
          Lokesh Jharbade brings creative styling, attention to detail and trusted coordination for every event. Khushbu Event & Decoration blends elegance with fast local delivery to create memorable celebrations.
        </p>
        <div className="grid gap-4 text-sm text-white/80">
          <div>
            <p className="text-gold">Owner</p>
            <p>Lokesh Jharbade</p>
          </div>
          <div>
            <p className="text-gold">Service area</p>
            <p>{locationText}</p>
          </div>
          <div>
            <p className="text-gold">WhatsApp</p>
            <a className="text-white" href={whatsappLink}>{phoneNumber}</a>
          </div>
        </div>
      </div>
      <div className="space-y-6 rounded-[2rem] border border-white/10 bg-black/30 p-8 shadow-glow">
        <h3 className="text-xl font-semibold text-white">What we believe in</h3>
        <ul className="space-y-4 text-sm leading-7 text-white/75">
          <li>Beautiful design that feels premium and intimate.</li>
          <li>Smooth mobile-first booking and fast customer support.</li>
          <li>Clear packages, transparent pricing, and quick execution.</li>
          <li>Photos and details that help your event look exceptional.</li>
        </ul>
      </div>
    </div>
  </section>
);

export default About;

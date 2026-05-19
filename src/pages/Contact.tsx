import SectionHeading from '../components/SectionHeading';
import { locationText, phoneNumber, whatsappLink } from '../data';

const Contact = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeading title="Contact" subtitle="Get in touch" />
    <div className="mt-12 grid gap-10 lg:grid-cols-2">
      <div className="space-y-6 rounded-[2rem] border border-white/10 bg-brand-800/80 p-8 shadow-glow">
        <h2 className="text-3xl font-semibold text-white">Reach out to book your event</h2>
        <p className="text-sm leading-7 text-white/75">
          Send a message on WhatsApp or call Lokesh directly. We handle decorations for weddings, birthdays, haldi, mehendi, baby showers, corporate events and home celebrations.
        </p>
        <div className="space-y-4 text-sm text-white/80">
          <p>
            <span className="text-gold">Phone:</span> <a className="text-white" href={`tel:${phoneNumber}`}>{phoneNumber}</a>
          </p>
          <p>
            <span className="text-gold">WhatsApp:</span> <a className="text-white" href={whatsappLink}>Chat on WhatsApp</a>
          </p>
          <p>
            <span className="text-gold">Address:</span> {locationText}
          </p>
          <p>
            <span className="text-gold">Instagram:</span>{' '}
            <a
              className="text-white"
              href="https://www.instagram.com/khushbu_event_decor_multai?igsh=a2poY3d3cnJkMTZ2"
              target="_blank"
              rel="noreferrer"
            >
              @khushbu_event_decor_multai
            </a>
          </p>
        </div>
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 shadow-glow">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14655.31208098811!2d78.06401213439756!3d22.56730338359886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397cd62516318d03%3A0xf3c7cc3d8027886f!2sMultai%2C%20Madhya%20Pradesh%20460165!5e0!3m2!1sen!2sin!4v1700000000000"
          className="h-96 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
);

export default Contact;

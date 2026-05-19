import { locationText, phoneNumber, whatsappLink } from '../data';

const Footer = () => (
  <footer className="border-t border-white/10 bg-brand-900/95 py-10 text-white/80">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
      <div>
        <h2 className="text-lg font-semibold text-white">Khushbu Event & Decoration</h2>
        <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
          Premium event decoration services in Multai, Betul. Weddings, birthdays, baby showers and home decor with elegant styling and fast WhatsApp booking.
        </p>
      </div>
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Contact</h3>
        <div className="mt-4 space-y-3 text-sm leading-7">
          <p>{locationText}</p>
          <p>Phone: <a className="text-white" href={`tel:${phoneNumber}`}>{phoneNumber}</a></p>
          <p>WhatsApp: <a className="text-white" href={whatsappLink}>Chat now</a></p>
          <p>
            Instagram: <a className="text-white" href="https://www.instagram.com/khushbu_event_decor_multai?igsh=a2poY3d3cnJkMTZ2" target="_blank" rel="noreferrer">@khushbu_event_decor_multai</a>
          </p>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Quick links</h3>
        <div className="mt-4 grid gap-3 text-sm">
          <a href="/services" className="hover:text-white">Services</a>
          <a href="/gallery" className="hover:text-white">Gallery</a>
          <a href="/packages" className="hover:text-white">Packages</a>
          <a href="/booking" className="hover:text-white">Book Now</a>
        </div>
      </div>
    </div>
    <div className="mx-auto mt-10 max-w-7xl px-4 text-center text-xs text-white/50 sm:px-6">
      © {new Date().getFullYear()} Khushbu Event & Decoration. Designed for fast mobile booking.
    </div>
  </footer>
);

export default Footer;

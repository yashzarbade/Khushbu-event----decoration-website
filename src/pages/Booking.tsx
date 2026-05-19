import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { whatsappLink } from '../data';

const Booking = () => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [eventType, setEventType] = useState('Wedding Decoration');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');

  const message = useMemo(() => {
    const text = `Hi, I want to book ${eventType} on ${eventDate || 'a date'} at ${location || 'your location'}. My name is ${fullName || 'Guest'}, contact ${mobile || ''}. Budget: ${budget || 'not specified'}. Notes: ${notes || 'none'}.`;
    return encodeURIComponent(text);
  }, [eventType, eventDate, location, fullName, mobile, budget, notes]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading title="Booking" subtitle="Reserve your date" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8 rounded-[2rem] border border-white/10 bg-brand-800/80 p-8 shadow-glow">
          <p className="text-sm text-white/70">
            Fill in your details and tap the WhatsApp button to send a booking inquiry directly to Lokesh. We will respond quickly and confirm your decoration plan.
          </p>
          <form className="grid gap-5">
            <label className="space-y-2 text-sm text-white/80">
              Full Name
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none transition focus:border-gold"
                placeholder="Your full name"
              />
            </label>
            <label className="space-y-2 text-sm text-white/80">
              Mobile Number
              <input
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none transition focus:border-gold"
                placeholder="94244 94604"
                type="tel"
              />
            </label>
            <label className="space-y-2 text-sm text-white/80">
              Event Type
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none transition focus:border-gold"
              >
                <option>Wedding Decoration</option>
                <option>Birthday Decoration</option>
                <option>Haldi Decoration</option>
                <option>Mehendi Decoration</option>
                <option>Baby Shower Decoration</option>
                <option>Home Decoration</option>
                <option>Balloon Decoration</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-white/80">
              Event Date
              <input
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none transition focus:border-gold"
                type="date"
              />
            </label>
            <label className="space-y-2 text-sm text-white/80">
              Event Location
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none transition focus:border-gold"
                placeholder="Post Mangona Kala, Multai"
              />
            </label>
            <label className="space-y-2 text-sm text-white/80">
              Budget
              <input
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none transition focus:border-gold"
                placeholder="e.g. ₹12,000"
              />
            </label>
            <label className="space-y-2 text-sm text-white/80">
              Additional Notes
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="h-28 w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none transition focus:border-gold"
                placeholder="Tell us your theme, guest count or special requests"
              />
            </label>
            <a
              href={`${whatsappLink}?text=${message}`}
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-4 text-sm font-semibold text-brand-900 transition hover:bg-yellow-300"
            >
              Send Booking Inquiry on WhatsApp
            </a>
          </form>
        </div>
        <aside className="space-y-8 rounded-[2rem] border border-white/10 bg-black/30 p-6 shadow-glow md:p-8">
          <div className="rounded-[1.75rem] bg-brand-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Booking confirmation</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Pay ₹199 to confirm your inquiry</h3>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Share your payment screenshot on WhatsApp after sending the inquiry to lock your booking.
            </p>
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-sm text-white/80">
              <p className="text-gold">UPI ID</p>
              <p className="font-medium">9424494604@apl</p>
            </div>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-black/30 p-4">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">QR Code</p>
            <img src="/images/upi-qr-code.webp" alt="UPI QR Code" className="mt-4 rounded-3xl border border-white/10" />
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Need help?</p>
            <p className="mt-3 text-sm leading-7 text-white/75">
              Message on WhatsApp if you need a custom package, weekend event support, or decoration ideas for your theme.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Booking;

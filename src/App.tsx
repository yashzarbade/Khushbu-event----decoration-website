import { AnimatePresence, motion } from 'framer-motion';
import { type ReactNode, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import FloatingCta from './components/FloatingCta';
import Footer from './components/Footer';
import About from './pages/About';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Services from './pages/Services';
import Testimonials from './pages/Testimonials';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Packages', path: '/packages' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Book', path: '/booking' }
];

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-900/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <NavLink to="/" className="font-display text-xl font-semibold tracking-tight text-white">
            Khushbu Event & Decoration
          </NavLink>
          <nav className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-semibold transition ${isActive ? 'text-gold' : 'text-white/80 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="tel:+919424494604"
              className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-gold hover:text-gold md:inline-flex"
            >
              Call
            </a>
            <a
              href="https://wa.me/919424494604"
              className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-brand-900 transition hover:bg-yellow-300"
            >
              WhatsApp
            </a>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-gold hover:bg-white/10"
              aria-label="Open navigation menu"
            >
              <span className="flex h-5 w-5 flex-col justify-between">
                <span className="block h-0.5 w-full rounded-full bg-white" />
                <span className="block h-0.5 w-full rounded-full bg-white" />
                <span className="block h-0.5 w-full rounded-full bg-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md md:hidden"
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-24 flex max-w-sm flex-col gap-6 rounded-[2rem] border border-white/10 bg-brand-900/95 p-6 shadow-glow"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Menu</p>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-white transition hover:border-gold hover:bg-white/10"
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>
              <nav className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-3xl px-4 py-3 text-base font-semibold transition ${
                        isActive ? 'bg-gold/10 text-gold' : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <main className="relative">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<PageMotion><Home /></PageMotion>} />
            <Route path="/services" element={<PageMotion><Services /></PageMotion>} />
            <Route path="/gallery" element={<PageMotion><Gallery /></PageMotion>} />
            <Route path="/packages" element={<PageMotion><Packages /></PageMotion>} />
            <Route path="/testimonials" element={<PageMotion><Testimonials /></PageMotion>} />
            <Route path="/about" element={<PageMotion><About /></PageMotion>} />
            <Route path="/contact" element={<PageMotion><Contact /></PageMotion>} />
            <Route path="/booking" element={<PageMotion><Booking /></PageMotion>} />
            <Route path="*" element={<PageMotion><Home /></PageMotion>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
};

const PageMotion = ({ children }: { children: ReactNode }) => (
  <motion.div
    key="page"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.35, ease: 'easeOut' }}
    className="overflow-hidden"
  >
    {children}
  </motion.div>
);

export default App;

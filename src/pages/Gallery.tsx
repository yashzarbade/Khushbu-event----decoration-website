import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import VideoModal from '../components/VideoModal';
import { galleryCategories, galleryItems, videoReels } from '../data';

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('birthday');
  const [selectedVideo, setSelectedVideo] = useState<null | typeof videoReels[0]>(null);
  const filtered = useMemo(
    () => galleryItems.filter((item) => item.category === activeTab),
    [activeTab]
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading title="Gallery" subtitle="Event highlights" />
      <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-7 text-white/70 sm:text-base">
        Explore our best event setups by category. Every photo is optimized for speed, mobile, and modern storytelling.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        {galleryCategories.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              activeTab === tab.key
                ? 'border-gold bg-gold/10 text-gold'
                : 'border-white/15 bg-white/5 text-white/80 hover:border-gold hover:text-gold'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <motion.div
            key={item.src}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/30 shadow-glow"
          >
            <img src={item.src} alt={item.alt} loading="lazy" className="h-72 w-full object-cover transition duration-500 hover:scale-105" />
            <div className="p-4 text-sm text-white/80">{item.alt}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 rounded-[2rem] border border-white/10 bg-brand-800/80 p-6 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Video reels</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Watch our decor moments</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/70">
            Tap a reel to play it. Only one video loads at a time so your phone stays fast and smooth.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {videoReels.map((video) => (
            <button
              key={video.title}
              type="button"
              onClick={() => setSelectedVideo(video)}
              className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/30 text-left transition hover:border-gold/30 hover:bg-white/5"
            >
              <div className="relative h-56 overflow-hidden bg-black">
                <img
                  src={video.poster}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-brand-900 text-xl font-semibold">
                    ▶
                  </span>
                </div>
              </div>
              <div className="p-4 text-sm font-semibold text-white">{video.title}</div>
            </button>
          ))}
        </div>
      </div>

      <VideoModal
        open={Boolean(selectedVideo)}
        title={selectedVideo?.title ?? ''}
        src={selectedVideo?.src ?? ''}
        poster={selectedVideo?.poster ?? ''}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
};

export default Gallery;

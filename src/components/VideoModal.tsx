import { AnimatePresence, motion } from 'framer-motion';

interface VideoModalProps {
  open: boolean;
  title: string;
  src: string;
  poster: string;
  onClose: () => void;
}

const VideoModal = ({ open, title, src, poster, onClose }: VideoModalProps) => (
  <AnimatePresence>
    {open ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-brand-900 shadow-glow"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-white/10 p-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">Video reel</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:border-gold hover:bg-white/10"
            >
              Close
            </button>
          </div>
          <video
            controls
            playsInline
            preload="metadata"
            poster={poster}
            className="h-[calc(100vh-10rem)] w-full bg-black object-cover sm:h-[580px]"
            src={src}
          />
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);

export default VideoModal;

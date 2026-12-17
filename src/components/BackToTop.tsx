import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  visible: boolean;
  onClick: () => void;
}

export function BackToTop({ visible, onClick }: BackToTopProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="back-to-top-btn"
          onClick={onClick}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <ArrowUp size={18} strokeWidth={1.85} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

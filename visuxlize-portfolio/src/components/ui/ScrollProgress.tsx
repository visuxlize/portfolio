import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin gradient reading-progress bar pinned to the top of the viewport. */
const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #06b6d4, #6366f1 55%, #a855f7)',
      }}
      aria-hidden
    />
  );
};

export default ScrollProgress;

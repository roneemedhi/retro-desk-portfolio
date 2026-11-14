import { motion } from 'framer-motion';
import { useState } from 'react';
import { useSceneTimer } from '@/lib/video';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene5() {
  const [settle, setSettle] = useState(false);
  const [bridge, setBridge] = useState(false);
  useSceneTimer([
    { time: 4260, callback: () => setSettle(true) },
    { time: 5260, callback: () => setBridge(true) },
  ]);
  return (
    <motion.section
      className="scene scene-five"
      initial={{ clipPath: 'circle(0% at 24% 48%)', rotateY: 7 }}
      animate={{ clipPath: 'circle(145% at 24% 48%)', rotateY: 0 }}
      exit={{ clipPath: 'circle(0% at 66% 44%)', scale: 1.03, opacity: 0 }}
      transition={{ duration: 0.78, ease: EASE }}
    >
      <motion.div className="closing-portrait" animate={{ scale: settle ? 0.93 : 1, x: bridge ? '2%' : 0 }} transition={{ duration: 0.75, ease: EASE }}>
        <img src={`${import.meta.env.BASE_URL}images/ronee-casual.jpg`} alt="Ronee Medhi outdoors" />
      </motion.div>
      <motion.div className="closing-copy" animate={{ y: settle ? '-1.5%' : 0, scale: settle ? 0.98 : 1 }} transition={{ duration: 0.72, ease: EASE }}>
        <motion.img className="rm-mark" src={`${import.meta.env.BASE_URL}ronee-mark.svg`} alt="RM" initial={{ opacity: 0, scale: 0.6, rotate: -16 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.36, duration: 0.64, type: 'spring', stiffness: 240, damping: 20 }} />
        <motion.p className="closing-name" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, duration: 0.48 }}>RONEE MEDHI</motion.p>
        <motion.p className="closing-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.82 }}>Head of Product</motion.p>
        <motion.div className="closing-rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.05, duration: 0.62, ease: EASE }} />
        <motion.h2 initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.7, ease: EASE }}>
          Make the next step<br /><em>feel human.</em>
        </motion.h2>
        <motion.p className="closing-detail" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.25, duration: 0.48 }}>
          13+ years <span>·</span> Engineering foundation <span>·</span> MBA, University of Nottingham
        </motion.p>
      </motion.div>
      <motion.div className="closing-aperture" animate={{ scale: bridge ? 5 : 1, opacity: bridge ? 0.9 : 0.2 }} transition={{ duration: 0.75, ease: EASE }} />
      <span className="frame-index">05 / 05</span>
    </motion.section>
  );
}

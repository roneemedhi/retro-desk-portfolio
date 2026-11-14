import { motion } from 'framer-motion';
import { useState } from 'react';
import { useSceneTimer } from '@/lib/video';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene1() {
  const [phase, setPhase] = useState(0);
  useSceneTimer([
    { time: 520, callback: () => setPhase(1) },
    { time: 1180, callback: () => setPhase(2) },
    { time: 2380, callback: () => setPhase(3) },
    { time: 3540, callback: () => setPhase(4) },
    { time: 4460, callback: () => setPhase(5) },
  ]);

  return (
    <motion.section
      className="scene scene-one"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 0 100%)', scale: 1.05, opacity: 0 }}
      transition={{ duration: 0.72, ease: EASE }}
    >
      <motion.img
        className="scene-one-room"
        src={`${import.meta.env.BASE_URL}images/ron-hero.jpg`}
        alt=""
        initial={{ scale: 1.16, x: '2%' }}
        animate={{ scale: 1.04, x: '-1%' }}
        transition={{ duration: 5.2, ease: 'linear' }}
      />
      <div className="scene-one-wash" />
      <motion.div
        className="window-slice"
        initial={{ width: '1.2%' }}
        animate={{ width: phase >= 1 ? '34%' : '1.2%' }}
        transition={{ duration: 1.15, ease: EASE }}
      >
        <img src={`${import.meta.env.BASE_URL}images/ronee-professional.jpg`} alt="" />
      </motion.div>
      <motion.div className="scene-one-copy">
        <motion.p className="eyebrow-film" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.13, duration: 0.5 }}>
          PRODUCT BY RONEE
        </motion.p>
        <div className="hook-mask">
          <motion.h1 initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35, duration: 0.68, ease: EASE }}>
            Make the complex
          </motion.h1>
        </div>
        <div className="hook-mask">
          <motion.h1 className="serif-italic" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.78, duration: 0.72, ease: EASE }}>
            feel human.
          </motion.h1>
        </div>
        <motion.p className="film-subline" initial={{ opacity: 0, y: 14 }} animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 14 }} transition={{ duration: 0.45 }}>
          Head of Product <span>·</span> Engineering roots
        </motion.p>
        <motion.div className="years-tag" initial={{ opacity: 0, x: -12 }} animate={{ opacity: phase >= 4 ? 1 : 0, x: phase >= 4 ? 0 : -12 }} transition={{ duration: 0.42 }}>
          13+ years building products
        </motion.div>
        <motion.div className="clay-rule" initial={{ scaleX: 0 }} animate={{ scaleX: phase >= 3 ? 1 : 0 }} transition={{ duration: 0.55, ease: EASE }} />
      </motion.div>
      <motion.span className="frame-index" animate={{ opacity: phase >= 5 ? 0.85 : 0.45 }}>01 / 05</motion.span>
      <motion.div className="scene-one-mullion" animate={{ x: phase >= 5 ? '14vw' : 0, scaleY: phase >= 5 ? 1.25 : 1 }} transition={{ duration: 0.7, ease: EASE }} />
    </motion.section>
  );
}

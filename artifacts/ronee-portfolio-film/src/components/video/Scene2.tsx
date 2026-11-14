import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useSceneTimer } from '@/lib/video';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene2() {
  const [human, setHuman] = useState(false);
  const [credential, setCredential] = useState(false);
  const [push, setPush] = useState(false);
  useSceneTimer([
    { time: 2360, callback: () => setHuman(true) },
    { time: 4050, callback: () => setCredential(true) },
    { time: 4910, callback: () => setPush(true) },
  ]);
  return (
    <motion.section
      className="scene scene-two"
      initial={{ clipPath: 'inset(0 0 0 100%)', rotateY: -8 }}
      animate={{ clipPath: 'inset(0 0 0 0%)', rotateY: 0 }}
      exit={{ clipPath: 'circle(0% at 54% 48%)', scale: 1.08, opacity: 0 }}
      transition={{ duration: 0.68, ease: EASE }}
    >
      <motion.div className="portrait-panel" initial={{ x: '-7%', rotateY: 10 }} animate={{ x: push ? '-2%' : 0, rotateY: 0, scale: push ? 1.08 : 1 }} transition={{ duration: 1.2, ease: EASE }}>
        <img src={`${import.meta.env.BASE_URL}images/ronee-professional.jpg`} alt="Ronee Medhi" />
        <div className="portrait-overlay" />
      </motion.div>
      <div className="scene-two-field">
        <motion.div className="scene-two-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.42, duration: 0.8, ease: EASE }} />
        <motion.p className="eyebrow-film light-eyebrow" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }}>
          ENGINEERING FOUNDATION
        </motion.p>
        <div className="phrase-stage">
          <AnimatePresence mode="sync">
            <motion.h2 key={human ? 'people' : 'code'} className="scene-two-phrase" initial={{ opacity: 0, y: 42, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -35, skewX: -8 }} transition={{ duration: 0.48, ease: EASE }}>
              {human ? <>Close to<br /><em>people.</em></> : <>Close to<br /><em>the code.</em></>}
            </motion.h2>
          </AnimatePresence>
        </div>
        <motion.div className="connector-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.88, duration: 0.72, ease: EASE }} />
        <motion.p className="nottingham-line" initial={{ opacity: 0, y: 12 }} animate={{ opacity: credential ? 1 : 0, y: credential ? 0 : 12 }} transition={{ duration: 0.42 }}>
          MBA <span>·</span> University of Nottingham
        </motion.p>
      </div>
      <motion.div className="round-carrier" animate={{ scale: push ? 12 : 1, x: push ? '8vw' : 0, opacity: push ? 0.1 : 1 }} transition={{ duration: 0.74, ease: EASE }} />
      <span className="frame-index frame-index-light">02 / 05</span>
    </motion.section>
  );
}

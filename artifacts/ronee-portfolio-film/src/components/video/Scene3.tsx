import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useSceneTimer } from '@/lib/video';

const EASE = [0.22, 1, 0.36, 1] as const;
const METRICS = [
  { figure: '10M+', label: 'monthly active users scaled' },
  { figure: '100K+', label: 'platform users · 0→1' },
  { figure: '50+', label: 'team members led' },
];

export function Scene3() {
  const [metric, setMetric] = useState(0);
  const [labelVisible, setLabelVisible] = useState(false);
  const [handoff, setHandoff] = useState(false);
  useSceneTimer([
    { time: 720, callback: () => setLabelVisible(true) },
    { time: 2040, callback: () => { setMetric(1); setLabelVisible(false); } },
    { time: 2790, callback: () => setLabelVisible(true) },
    { time: 3730, callback: () => { setMetric(2); setLabelVisible(false); } },
    { time: 4500, callback: () => setLabelVisible(true) },
    { time: 5520, callback: () => setHandoff(true) },
  ]);
  return (
    <motion.section
      className="scene scene-three"
      initial={{ clipPath: 'circle(0% at 52% 50%)', scale: 0.97 }}
      animate={{ clipPath: 'circle(145% at 52% 50%)', scale: 1 }}
      exit={{ clipPath: 'inset(0 100% 0 0)', scale: 1.04, opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="metric-backdrop" />
      <motion.div className="metric-orbit" animate={{ rotate: 360, scale: handoff ? 0.7 : 1 }} transition={{ rotate: { duration: 18, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.55, ease: EASE } }}>
        <span /><span /><span /><span />
      </motion.div>
      <motion.div className="metric-topline" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.28, duration: 0.65 }} />
      <p className="eyebrow-film metric-eyebrow">BUILT AT SCALE</p>
      <div className="metric-stage">
        <AnimatePresence mode="sync">
          <motion.div key={metric} className="metric-lockup" initial={{ opacity: 0, y: 50, scale: 0.84, rotateX: -15 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} exit={{ opacity: 0, y: -48, scale: 0.94 }} transition={{ duration: 0.56, ease: EASE }}>
            <motion.div className="metric-figure">{METRICS[metric].figure}</motion.div>
            <motion.p className="metric-label" initial={{ opacity: 0 }} animate={{ opacity: labelVisible ? 1 : 0 }} transition={{ duration: 0.32 }}>
              {METRICS[metric].label}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
      <motion.div className="metric-ring" animate={{ rotate: handoff ? -28 : 0, scale: handoff ? 0.66 : 1 }} transition={{ duration: 0.56, ease: EASE }} />
      <motion.div className="metric-track" initial={{ scaleX: 0 }} animate={{ scaleX: handoff ? 1 : 0 }} transition={{ duration: 0.7, ease: EASE }} />
      <span className="metric-count">0{metric + 1} <i>/ 03</i></span>
    </motion.section>
  );
}

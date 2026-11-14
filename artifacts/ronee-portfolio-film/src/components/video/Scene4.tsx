import { motion } from 'framer-motion';
import { useState } from 'react';
import { useSceneTimer } from '@/lib/video';

const EASE = [0.22, 1, 0.36, 1] as const;
const COMPANIES = [
  'Cisco', 'HealthifyMe', 'CardUp', 'Khatabook', 'Zuari FarmHub',
  'Vantage Circle', 'eComicUni', 'GLG Global', 'NEST Management', 'Candida Enterprise',
];
const SECTORS = ['Fintech', 'Wellness', 'AgriTech', 'SaaS', 'Creator tools'];

export function Scene4() {
  const [sectors, setSectors] = useState(false);
  const [fold, setFold] = useState(false);
  useSceneTimer([
    { time: 4510, callback: () => setSectors(true) },
    { time: 5770, callback: () => setFold(true) },
  ]);
  return (
    <motion.section
      className="scene scene-four"
      initial={{ clipPath: 'inset(0 0 100% 0)', rotateX: 7 }}
      animate={{ clipPath: 'inset(0 0 0% 0)', rotateX: 0 }}
      exit={{ clipPath: 'inset(0 0 0 100%)', rotateY: -9, opacity: 0 }}
      transition={{ duration: 0.68, ease: EASE }}
    >
      <div className="career-field" />
      <motion.h2 className="career-title" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.55, ease: EASE }}>
        A career in<br /><em>useful things.</em>
      </motion.h2>
      <svg className="career-route" viewBox="0 0 1600 800" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M110 650 C300 650 300 420 490 420 S700 610 850 500 S1050 280 1210 340 S1400 420 1510 170" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 5.2, ease: 'linear' }} />
      </svg>
      <div className="career-stops">
        {COMPANIES.map((company, index) => (
          <motion.div
            className={`career-stop career-stop-${index + 1}`}
            key={company}
            initial={{ opacity: 0, scale: 0.78, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.33 + index * 0.38, duration: 0.38, ease: EASE }}
          >
            <span className="stop-dot" />
            <span>{company}</span>
          </motion.div>
        ))}
      </div>
      <div className="sector-line">
        {SECTORS.map((sector, index) => (
          <motion.span key={sector} initial={{ opacity: 0, y: 10 }} animate={{ opacity: sectors ? 1 : 0, y: sectors ? 0 : 10 }} transition={{ delay: index * 0.12, duration: 0.35 }}>
            {sector}
          </motion.span>
        ))}
      </div>
      <motion.div className="career-fold" animate={{ rotateY: fold ? -88 : 0, x: fold ? '-3%' : 0 }} transition={{ duration: 0.78, ease: EASE }} />
      <span className="frame-index frame-index-light">04 / 05</span>
    </motion.section>
  );
}

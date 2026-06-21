import { motion, AnimatePresence } from 'framer-motion'

export default function AchievementUnlockedTitle({ visible, title, org, date, desc }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-x-0 bottom-[14%] flex flex-col items-center text-center px-6 pointer-events-none"
        >
          <motion.div
            initial={{ letterSpacing: '0.5em', opacity: 0 }}
            animate={{ letterSpacing: '0.3em', opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-eyebrow text-crimson text-[13px] uppercase mb-2"
          >
            Achievement Unlocked
          </motion.div>
          <div className="font-title text-[clamp(24px,4.6vw,44px)] text-text leading-tight">{title}</div>
          <div className="font-mono text-[12px] text-amber mt-1.5">
            {org} {date ? `· ${date}` : ''}
          </div>
          {desc ? <div className="font-body text-[13.5px] text-muted mt-2 max-w-[460px]">{desc}</div> : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

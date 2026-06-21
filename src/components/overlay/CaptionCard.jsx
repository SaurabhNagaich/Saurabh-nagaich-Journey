import { motion } from 'framer-motion'

const variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
}

export default function CaptionCard({ eyebrow, title, subtitle, align = 'left', delay = 0, accent = '#f5a623', children }) {
  const alignClass = align === 'right' ? 'items-end text-right' : align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={variants}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={`flex flex-col ${alignClass} gap-2 max-w-[520px]`}
    >
      {eyebrow ? (
        <div
          className="font-eyebrow text-[12px] tracking-[0.18em] uppercase"
          style={{ color: accent }}
        >
          {eyebrow}
        </div>
      ) : null}
      {title ? (
        <h2 className="font-title text-[clamp(28px,5vw,52px)] leading-[0.95] tracking-wide text-text">
          {title}
        </h2>
      ) : null}
      {subtitle ? (
        <p className="font-body text-[14.5px] text-muted leading-relaxed">{subtitle}</p>
      ) : null}
      {children}
    </motion.div>
  )
}

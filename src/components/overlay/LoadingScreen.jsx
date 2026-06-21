import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { useDirector } from '../../director/useDirector'

export default function LoadingScreen() {
  const { hasStarted, play } = useDirector()

  if (hasStarted) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 bg-void flex flex-col items-center justify-center px-6 text-center"
    >
      <div className="font-mono text-[11px] tracking-[0.3em] text-mutedDim mb-4">A SHORT FILM, AUTOPLAYING</div>
      <h1 className="font-title text-[clamp(34px,7vw,76px)] text-text leading-[0.95] tracking-wide mb-3">
        THE AUTHORIZATION CUT
      </h1>
      <p className="font-body text-[15px] text-muted max-w-[460px] mb-8">
        {profile.name} — {profile.title}. {profile.logline}
      </p>
      <button
        type="button"
        onClick={play}
        className="font-eyebrow text-[14px] tracking-[0.1em] uppercase px-7 py-3.5 rounded-full bg-amber text-void shadow-glowAmber hover:bg-[#ffb84d] transition-colors"
      >
        ▶ Begin the film
      </button>
      <div className="font-mono text-[10.5px] text-mutedDim mt-6">
        Runs ~1.5 min · plays automatically · pause or skip anytime
      </div>
    </motion.div>
  )
}

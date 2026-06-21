import { AnimatePresence, motion } from 'framer-motion'
import { useDirector } from '../../director/useDirector'

export default function SlateTransition() {
  const { scene, index } = useDirector()
  if (!scene) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={index}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 1 }}
        transition={{ duration: 0.001 }}
        className="fixed inset-0 z-40 pointer-events-none bg-black flex items-center justify-center"
        style={{ willChange: 'opacity' }}
      >
        <motion.div
          initial={{ opacity: 1, scale: 0.96 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3"
        >
          <div className="font-mono text-amber text-[12px] tracking-[0.25em]">SCENE {scene.code}</div>
          <div className="font-title text-[clamp(20px,3.4vw,30px)] text-text tracking-wide text-center px-6">
            {scene.label}
          </div>
          <div className="w-10 h-px bg-line" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

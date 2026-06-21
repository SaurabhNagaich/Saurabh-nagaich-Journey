import { AnimatePresence } from 'framer-motion'
import AchievementUnlockedTitle from '../../components/overlay/AchievementUnlockedTitle'
import { achievements } from '../../data/profile'

export default function Achievements2D({ progress }) {
  const n = achievements.length
  const activeIndex = Math.min(n - 1, Math.floor(progress * n))
  const a = achievements[activeIndex]

  return (
    <div className="absolute inset-0">
      <AnimatePresence mode="wait">
        <AchievementUnlockedTitle
          key={a.title}
          visible
          title={a.title}
          org={a.org}
          date={a.date}
          desc={a.desc}
        />
      </AnimatePresence>
    </div>
  )
}

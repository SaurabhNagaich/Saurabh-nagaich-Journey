import CaptionCard from '../../components/overlay/CaptionCard'
import { goals } from '../../data/profile'

export default function Goals2D() {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[920px]">
        {goals.map((g, i) => (
          <CaptionCard key={g.n} align="left" eyebrow={`GOAL ${g.n}`} title={g.t} subtitle={g.d} delay={i * 0.15} />
        ))}
      </div>
    </div>
  )
}

import { AnimatePresence } from 'framer-motion'
import CaptionCard from '../../components/overlay/CaptionCard'
import DataChip from '../../components/overlay/DataChip'
import { projects } from '../../data/profile'

const COLORS = ['#f5a623', '#4fd6ff', '#e0394a']

export default function Projects2D({ progress }) {
  const activeIndex = Math.min(projects.length - 1, Math.floor(progress * projects.length))
  const p = projects[activeIndex]
  const accent = COLORS[activeIndex % 3]

  return (
    <div className="absolute inset-0 flex items-end px-6 sm:px-14 pb-[12%]">
      <AnimatePresence mode="wait">
        <CaptionCard key={p.code} eyebrow={`${p.code} · ${p.tag}`} title={p.name} subtitle={p.desc} accent={accent}>
          <div className="flex flex-wrap gap-2 mt-1">
            {p.tech.map((t) => (
              <DataChip key={t} accent={accent}>{t}</DataChip>
            ))}
          </div>
          <div className="font-mono text-[12px] mt-2" style={{ color: accent }}>{p.impact}</div>
        </CaptionCard>
      </AnimatePresence>
    </div>
  )
}

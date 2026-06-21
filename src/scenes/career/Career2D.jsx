import { AnimatePresence } from 'framer-motion'
import CaptionCard from '../../components/overlay/CaptionCard'
import DataChip from '../../components/overlay/DataChip'
import { roles, companyMeta } from '../../data/profile'

export default function Career2D({ progress }) {
  const activeIndex = Math.min(roles.length - 1, Math.floor(progress * roles.length))
  const r = roles[activeIndex]

  return (
    <div className="absolute inset-0 flex items-center px-6 sm:px-14">
      <AnimatePresence mode="wait">
        <CaptionCard
          key={r.role}
          eyebrow={`${companyMeta.name} · ${companyMeta.sub}`}
          title={r.role}
          subtitle={r.period}
        >
          <ul className="font-body text-[13px] text-muted leading-relaxed list-disc pl-4 space-y-1 mt-1 max-w-[480px]">
            {r.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {r.badge ? (
            <div className="mt-2">
              <DataChip accent="#e0394a">{r.badge}</DataChip>
            </div>
          ) : null}
        </CaptionCard>
      </AnimatePresence>
    </div>
  )
}

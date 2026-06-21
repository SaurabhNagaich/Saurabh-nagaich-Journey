import CaptionCard from '../../components/overlay/CaptionCard'
import DataChip from '../../components/overlay/DataChip'
import { mba, certifications } from '../../data/profile'

export default function MBA2D() {
  return (
    <div className="absolute inset-0 flex items-center px-6 sm:px-14">
      <CaptionCard eyebrow={mba.status} title={mba.degree} subtitle={`${mba.school} · ${mba.period}`} accent="#4fd6ff">
        <div className="flex flex-wrap gap-2 mt-1.5 max-w-[480px]">
          {certifications.slice(0, 4).map((c) => (
            <DataChip key={c.name} accent="#4fd6ff">{c.name}</DataChip>
          ))}
        </div>
      </CaptionCard>
    </div>
  )
}

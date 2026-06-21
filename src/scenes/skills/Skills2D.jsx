import CaptionCard from '../../components/overlay/CaptionCard'
import DataChip from '../../components/overlay/DataChip'
import { skillTowers } from '../../data/profile'

export default function Skills2D() {
  const core = skillTowers.filter((s) => s.group === 'core')
  const specialist = skillTowers.filter((s) => s.group === 'specialist')

  return (
    <div className="absolute inset-0 flex items-end px-6 sm:px-14 pb-[10%]">
      <CaptionCard eyebrow="Capacity assessed" title="The tech city" subtitle="Tower height is self-assessed proficiency." accent="#4fd6ff">
        <div className="flex flex-col gap-1.5 mt-1.5">
          <div className="flex flex-wrap gap-2">
            {core.map((s) => (
              <DataChip key={s.name} accent="#4fd6ff">{s.name} · {s.pct}%</DataChip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {specialist.map((s) => (
              <DataChip key={s.name} accent="#f5a623">{s.name} · {s.pct}%</DataChip>
            ))}
          </div>
        </div>
      </CaptionCard>
    </div>
  )
}

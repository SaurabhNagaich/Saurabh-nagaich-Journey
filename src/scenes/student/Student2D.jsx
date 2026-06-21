import CaptionCard from '../../components/overlay/CaptionCard'
import DataChip from '../../components/overlay/DataChip'
import { education } from '../../data/profile'

export default function Student2D() {
  const ed = education[0]
  return (
    <div className="absolute inset-0 flex items-center px-6 sm:px-14">
      <CaptionCard
        eyebrow="Where it started"
        title={ed.school}
        subtitle={ed.degree}
      >
        <div className="flex flex-wrap gap-2 mt-1">
          <DataChip>{ed.period}</DataChip>
          <DataChip accent="#4fd6ff">{ed.extra}</DataChip>
        </div>
      </CaptionCard>
    </div>
  )
}

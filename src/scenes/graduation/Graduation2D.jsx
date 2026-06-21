import CaptionCard from '../../components/overlay/CaptionCard'
import DataChip from '../../components/overlay/DataChip'
import { education } from '../../data/profile'

export default function Graduation2D() {
  const ed = education[0]
  return (
    <div className="absolute inset-0 flex items-end justify-center px-6 pb-[14%]">
      <CaptionCard align="center" eyebrow="Degree conferred" title="Grade A+" subtitle={`${ed.degree} — ${ed.school}`}>
        <div className="flex gap-2 justify-center mt-1">
          <DataChip>Graduated {ed.period.split('—')[1]?.trim()}</DataChip>
        </div>
      </CaptionCard>
    </div>
  )
}

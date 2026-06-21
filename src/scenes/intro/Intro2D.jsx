import CaptionCard from '../../components/overlay/CaptionCard'
import { profile } from '../../data/profile'

export default function Intro2D() {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-6">
      <CaptionCard
        align="center"
        eyebrow="A short film"
        title={profile.name}
        subtitle={profile.title}
        delay={0.3}
      >
        <p className="font-body text-[13.5px] text-mutedDim max-w-[440px] mt-1">{profile.logline}</p>
      </CaptionCard>
    </div>
  )
}

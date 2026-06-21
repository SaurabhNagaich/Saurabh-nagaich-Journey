import { useDirector } from '../../director/useDirector'

function formatTime(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function ProgressBar() {
  const { scenes, index, overallProgress, overallElapsed, totalDuration, seekToOverall } = useDirector()

  const handleScrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    seekToOverall(ratio * totalDuration)
  }

  let cumulative = 0
  const markers = scenes.map((s) => {
    const start = cumulative
    cumulative += s.duration
    return { ...s, startRatio: totalDuration > 0 ? start / totalDuration : 0 }
  })

  return (
    <div className="w-full px-5 sm:px-8 pb-2">
      <div className="flex items-center gap-3 font-mono text-[11px] text-mutedDim mb-1.5">
        <span>{formatTime(overallElapsed)}</span>
        <div
          className="relative flex-1 h-[18px] cursor-pointer group"
          onClick={handleScrub}
          role="slider"
          aria-label="Film progress"
          aria-valuenow={Math.round(overallProgress * 100)}
        >
          {/* sprocket ticks */}
          <div className="absolute inset-x-0 top-0 flex justify-between px-[1px]">
            {Array.from({ length: 36 }).map((_, i) => (
              <span key={i} className="w-[2px] h-[3px] bg-line" />
            ))}
          </div>
          {/* track */}
          <div className="absolute inset-x-0 top-[7px] h-[3px] rounded-full bg-line overflow-hidden">
            <div
              className="h-full bg-amber transition-[width] duration-100"
              style={{ width: `${overallProgress * 100}%` }}
            />
          </div>
          {/* scene markers */}
          {markers.map((m) => (
            <span
              key={m.id}
              className={`absolute top-[3px] w-[2px] h-[11px] ${index === scenes.indexOf(m) ? 'bg-amber' : 'bg-mutedDim'}`}
              style={{ left: `${m.startRatio * 100}%` }}
              title={m.label}
            />
          ))}
          {/* playhead */}
          <div
            className="absolute top-[4px] w-2.5 h-2.5 rotate-45 bg-amber shadow-glowAmber -translate-x-1/2"
            style={{ left: `${overallProgress * 100}%` }}
          />
        </div>
        <span>{formatTime(totalDuration)}</span>
      </div>
    </div>
  )
}

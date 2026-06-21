import { useDirector } from '../../director/useDirector'

function IconPlay() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <path d="M2 1.2 L12.5 7 L2 12.8 Z" />
    </svg>
  )
}
function IconPause() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <rect x="2" y="1.5" width="3.4" height="11" />
      <rect x="8.6" y="1.5" width="3.4" height="11" />
    </svg>
  )
}
function IconPrev() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <rect x="1.5" y="1.5" width="2" height="11" />
      <path d="M12.5 1.5 L3.5 7 L12.5 12.5 Z" />
    </svg>
  )
}
function IconNext() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <rect x="10.5" y="1.5" width="2" height="11" />
      <path d="M1.5 1.5 L10.5 7 L1.5 12.5 Z" />
    </svg>
  )
}
function IconRestart() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M12 7A5 5 0 1 1 9.6 3.1" strokeLinecap="round" />
      <path d="M12 1.5 V4.5 H9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ControlButton({ onClick, label, children, primary }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex items-center justify-center rounded-full transition-colors ${
        primary
          ? 'w-10 h-10 bg-amber text-void hover:bg-[#ffb84d]'
          : 'w-8 h-8 text-muted hover:text-amber hover:bg-screenRaised'
      }`}
    >
      {children}
    </button>
  )
}

export default function PlaybackControls() {
  const { playing, togglePlaying, next, prev, restart, scene, index, scenes } = useDirector()

  return (
    <div className="flex items-center justify-center gap-3 pb-3">
      <ControlButton onClick={restart} label="Restart film">
        <IconRestart />
      </ControlButton>
      <ControlButton onClick={prev} label="Previous scene">
        <IconPrev />
      </ControlButton>
      <ControlButton onClick={togglePlaying} label={playing ? 'Pause' : 'Play'} primary>
        {playing ? <IconPause /> : <IconPlay />}
      </ControlButton>
      <ControlButton onClick={next} label="Next scene">
        <IconNext />
      </ControlButton>
      <span className="font-mono text-[10.5px] text-mutedDim ml-2 hidden sm:inline">
        {scene?.code} / {String(scenes.length - 1).padStart(2, '0')} — {scene?.label}
      </span>
    </div>
  )
}

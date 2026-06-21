import { useDirector } from '../../director/useDirector'

export default function SceneLabel() {
  const { scene, index, scenes } = useDirector()
  if (!scene) return null

  return (
    <div className="fixed top-[calc(clamp(0px,4vh,56px)+18px)] left-5 sm:left-8 z-20 font-mono text-[11px] text-mutedDim tracking-wide select-none">
      <span className="text-amber">SCENE {scene.code}</span>
      <span className="mx-1.5 text-line">/</span>
      <span>{String(scenes.length - 1).padStart(2, '0')}</span>
      <span className="mx-2 text-line">·</span>
      <span className="text-muted uppercase">{scene.label}</span>
    </div>
  )
}

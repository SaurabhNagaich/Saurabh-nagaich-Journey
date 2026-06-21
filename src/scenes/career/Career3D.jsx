import { useMemo } from 'react'
import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import Building from '../../components/world/Building'
import Beacon from '../../components/world/Beacon'
import { roles } from '../../data/profile'

const SPACING = 4.2

export default function Career3D({ progress }) {
  const activeIndex = Math.min(roles.length - 1, Math.floor(progress * roles.length))
  const localProgress = progress * roles.length - activeIndex

  const positions = useMemo(
    () => roles.map((_, i) => (i - (roles.length - 1) / 2) * SPACING),
    []
  )

  const beaconX = positions[activeIndex] + (localProgress - 0.5) * 0.6
  const camX = positions[activeIndex] * 0.6

  return (
    <group>
      <CameraRig position={[camX, 1.7, 7.5]} lookAt={[positions[activeIndex], 2.2, -2]} drift={0.08} lerp={0.045} />
      <directionalLight position={[3, 8, 4]} intensity={0.5} color="#f5a623" />
      <GroundPlane color="#100e15" />
      <ParticleField count={70} spread={20} height={6} color="#f5a623" size={0.02} mode="drift" />

      {roles.map((r, i) => (
        <Building
          key={r.role}
          position={[positions[i], 0, -3]}
          width={2.4}
          height={2.6 + i * 0.5}
          depth={2}
          label={i === activeIndex ? 'CoreCard Software' : ''}
          windowColor={i === activeIndex ? '#f5a623' : '#3a3548'}
          litWindows={i === activeIndex ? 0.65 : 0.2}
        />
      ))}

      <Beacon position={[beaconX, 0, 1.2]} color="#f5a623" />
    </group>
  )
}

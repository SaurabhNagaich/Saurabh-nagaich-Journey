import { useMemo } from 'react'
import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import GlowTower from '../../components/world/GlowTower'
import Beacon from '../../components/world/Beacon'
import { skillTowers } from '../../data/profile'

export default function Skills3D({ progress }) {
  const orbit = progress * Math.PI * 0.7

  const laid = useMemo(() => {
    const core = skillTowers.filter((s) => s.group === 'core')
    const spec = skillTowers.filter((s) => s.group === 'specialist')
    const spacing = 1.9
    const coreItems = core.map((s, i) => ({
      ...s,
      x: (i - (core.length - 1) / 2) * spacing,
      z: -2,
      color: '#4fd6ff',
    }))
    const specItems = spec.map((s, i) => ({
      ...s,
      x: (i - (spec.length - 1) / 2) * spacing,
      z: 1.6,
      color: '#f5a623',
    }))
    return [...coreItems, ...specItems]
  }, [])

  const camX = Math.sin(orbit) * 5
  const camZ = Math.cos(orbit) * 5 + 2

  return (
    <group>
      <CameraRig position={[camX, 2.6, camZ]} lookAt={[0, 1.6, -0.5]} drift={0} lerp={0.05} />
      <directionalLight position={[0, 8, 4]} intensity={0.4} color="#4fd6ff" />
      <GroundPlane color="#0a0a12" />
      <ParticleField count={140} spread={18} height={9} color="#4fd6ff" size={0.022} mode="rise" speed={0.5} />

      {laid.map((s) => (
        <GlowTower
          key={s.name}
          position={[s.x, 0, s.z]}
          height={0.6 + (s.pct / 100) * 3.4}
          radius={0.4}
          color={s.color}
          label={s.name}
        />
      ))}

      <Beacon position={[0, 0, 3.6]} color="#4fd6ff" scale={0.85} />
    </group>
  )
}

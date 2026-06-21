import { useMemo } from 'react'
import CameraRig from '../../components/world/CameraRig'
import ParticleField from '../../components/world/ParticleField'
import FloatingPanel3D from '../../components/world/FloatingPanel3D'
import Beacon from '../../components/world/Beacon'
import { projects } from '../../data/profile'

const SPACING = 5.5
const COLORS = ['#f5a623', '#4fd6ff', '#e0394a']

export default function Projects3D({ progress }) {
  const activeIndex = Math.min(projects.length - 1, Math.floor(progress * projects.length))

  const positions = useMemo(
    () => projects.map((_, i) => (i - (projects.length - 1) / 2) * SPACING),
    []
  )

  return (
    <group>
      <CameraRig position={[positions[activeIndex], 1.8, 6.5]} lookAt={[positions[activeIndex], 1.4, -2]} drift={0.1} lerp={0.04} />
      <directionalLight position={[2, 6, 4]} intensity={0.4} color="#f3eee6" />
      <ParticleField count={130} spread={22} height={9} color="#4fd6ff" size={0.025} mode="rise" speed={0.7} />

      {projects.map((p, i) => (
        <group key={p.code} position={[positions[i], 0, -2.5]}>
          {/* floating island platform */}
          <mesh position={[0, -0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.5, 24]} />
            <meshStandardMaterial color="#15131c" emissive={COLORS[i % 3]} emissiveIntensity={i === activeIndex ? 0.3 : 0.08} />
          </mesh>
          <FloatingPanel3D
            position={[0, 1.1, 0]}
            width={2}
            height={1.1}
            color={COLORS[i % 3]}
            intensity={i === activeIndex ? 1.1 : 0.4}
          />
        </group>
      ))}

      <Beacon position={[positions[activeIndex], -0.55, 1]} color={COLORS[activeIndex % 3]} scale={0.85} />
    </group>
  )
}

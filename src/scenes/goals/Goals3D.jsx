import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import Building from '../../components/world/Building'
import FloatingPanel3D from '../../components/world/FloatingPanel3D'
import Beacon from '../../components/world/Beacon'
import { goals } from '../../data/profile'

export default function Goals3D({ progress }) {
  const rise = Math.min(progress * 1.3, 1)

  return (
    <group>
      <CameraRig position={[0, 1.8 + rise * 0.6, 7]} lookAt={[0, 2 + rise, -4]} drift={0.06} />
      <directionalLight position={[0, 6, -4]} intensity={0.45} color="#f5a623" />
      <GroundPlane color="#0c0b12" />
      <ParticleField count={130} spread={20} height={10} color="#f5a623" size={0.022} mode="rise" speed={0.45} />

      {/* distant skyline silhouette */}
      {[-6, -3.5, -1, 1.5, 4, 6.5].map((x, i) => (
        <Building
          key={x}
          position={[x, 0, -9]}
          width={1.4}
          height={2 + (i % 3) * 1.2}
          depth={1.4}
          color="#0e0c14"
          windowColor="#4fd6ff"
          litWindows={0.2}
        />
      ))}

      {goals.map((g, i) => (
        <FloatingPanel3D
          key={g.n}
          position={[(i - 1) * 2.4, 1.3 + rise * 1.4 + i * 0.15, -3]}
          rotation={[0, (i - 1) * -0.15, 0]}
          width={1.8}
          height={1}
          color="#f5a623"
          intensity={0.8}
        />
      ))}

      <Beacon position={[0, 0, 2]} color="#f5a623" />
    </group>
  )
}

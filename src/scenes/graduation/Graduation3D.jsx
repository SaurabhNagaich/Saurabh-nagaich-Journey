import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import Beacon from '../../components/world/Beacon'
import SpotlightRig from '../../components/world/SpotlightRig'

export default function Graduation3D({ progress }) {
  return (
    <group>
      <CameraRig position={[Math.sin(progress * 2) * 0.6, 1.7, 6.5]} lookAt={[0, 1.4, 0]} drift={0.06} />
      <GroundPlane color="#15131c" />
      <SpotlightRig color="#f5a623" count={3} radius={5} targetY={1.2} />
      <ParticleField count={220} spread={10} height={8} color="#f5a623" size={0.045} mode="confetti" speed={1.1} />
      <ParticleField count={160} spread={10} height={8} color="#e0394a" size={0.04} mode="confetti" speed={0.8} />
      <ParticleField count={120} spread={10} height={8} color="#4fd6ff" size={0.035} mode="confetti" speed={1.4} />
      <Beacon position={[0, 0, 0]} color="#f5a623" scale={1.2} />
    </group>
  )
}

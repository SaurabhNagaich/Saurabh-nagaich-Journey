import CameraRig from '../../components/world/CameraRig'
import ParticleField from '../../components/world/ParticleField'
import GroundPlane from '../../components/world/GroundPlane'
import Beacon from '../../components/world/Beacon'

export default function Intro3D({ progress }) {
  const push = Math.min(progress * 1.4, 1)

  return (
    <group>
      <CameraRig position={[0, 1.5, 9 - push * 3.5]} lookAt={[0, 1.1, 0]} drift={0.08} />
      <directionalLight position={[3, 6, 4]} intensity={0.5} color="#f5a623" />
      <pointLight position={[0, 3, 2]} intensity={1.2} color="#e0394a" distance={10} />
      <GroundPlane color="#0e0c13" />
      <ParticleField count={160} spread={14} height={7} color="#f5a623" size={0.035} mode="drift" />
      <Beacon position={[0, 0, 0]} color="#f5a623" scale={1.15} />
    </group>
  )
}

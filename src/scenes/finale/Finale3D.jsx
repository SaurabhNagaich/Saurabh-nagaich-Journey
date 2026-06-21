import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import Beacon from '../../components/world/Beacon'

export default function Finale3D() {
  return (
    <group>
      <CameraRig position={[0, 1.5, 6]} lookAt={[0, 1.1, 0]} drift={0.05} lerp={0.02} />
      <directionalLight position={[2, 6, 4]} intensity={0.45} color="#f5a623" />
      <GroundPlane color="#0e0c13" />
      <ParticleField count={120} spread={14} height={7} color="#f5a623" size={0.03} mode="drift" />
      <Beacon position={[0, 0, 0]} color="#f5a623" scale={1.15} />
    </group>
  )
}

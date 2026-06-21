import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import Building from '../../components/world/Building'
import FloatingPanel3D from '../../components/world/FloatingPanel3D'
import Beacon from '../../components/world/Beacon'

export default function MBA3D({ progress }) {
  return (
    <group>
      <CameraRig position={[Math.sin(progress * 2) * 0.4, 1.6, 6.5]} lookAt={[0, 1.6, -1]} drift={0.08} />
      <directionalLight position={[2, 7, 3]} intensity={0.5} color="#4fd6ff" />
      <GroundPlane color="#0f0e16" />
      <ParticleField count={90} spread={16} height={6} color="#4fd6ff" size={0.022} mode="drift" />

      <Building position={[-2.6, 0, -4]} width={2.4} height={3} depth={2} label="SHOOLINI" windowColor="#4fd6ff" litWindows={0.5} />

      {/* dashboard panels */}
      <FloatingPanel3D position={[1.6, 1.7, -1.5]} rotation={[0, -0.3, 0]} width={1.6} height={1} color="#4fd6ff" intensity={0.9} />
      <FloatingPanel3D position={[2.6, 1.1, -0.5]} rotation={[0, -0.5, 0]} width={1.2} height={0.8} color="#f5a623" intensity={0.6} />

      <Beacon position={[0, 0, 1.2]} color="#4fd6ff" />
    </group>
  )
}

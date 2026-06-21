import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import Building from '../../components/world/Building'
import Beacon from '../../components/world/Beacon'
import { education } from '../../data/profile'

export default function Student3D({ progress }) {
  const pan = (progress - 0.5) * 3

  return (
    <group>
      <CameraRig position={[pan, 1.6, 8]} lookAt={[0, 2, -2]} drift={0.1} />
      <directionalLight position={[4, 8, 3]} intensity={0.55} color="#f5e0b3" />
      <GroundPlane color="#121017" />
      <ParticleField count={90} spread={16} height={6} color="#9b93a0" size={0.025} mode="drift" />

      <Building position={[-3.4, 0, -3]} width={2.6} height={3.6} depth={2.2} label={education[0].shortName} windowColor="#f5a623" litWindows={0.55} />
      <Building position={[3.2, 0, -4]} width={2.2} height={2.6} depth={2} label="LIBRARY" windowColor="#4fd6ff" litWindows={0.4} />
      <Building position={[0, 0, -6]} width={3.4} height={2.2} depth={2.4} label="" windowColor="#f5a623" litWindows={0.3} />

      {/* scattered "books" as small boxes near the figure */}
      <mesh position={[0.6, 0.06, 1.4]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.32, 0.05, 0.22]} />
        <meshStandardMaterial color="#e0394a" />
      </mesh>
      <mesh position={[0.8, 0.1, 1.3]} rotation={[0, -0.2, 0]}>
        <boxGeometry args={[0.3, 0.05, 0.21]} />
        <meshStandardMaterial color="#4fd6ff" />
      </mesh>

      <Beacon position={[0, 0, 1.5]} color="#f5a623" />
    </group>
  )
}

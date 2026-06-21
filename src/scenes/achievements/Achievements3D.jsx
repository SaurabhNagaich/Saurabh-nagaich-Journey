import CameraRig from '../../components/world/CameraRig'
import GroundPlane from '../../components/world/GroundPlane'
import ParticleField from '../../components/world/ParticleField'
import SpotlightRig from '../../components/world/SpotlightRig'
import Trophy from '../../components/world/Trophy'
import Beacon from '../../components/world/Beacon'
import { achievements } from '../../data/profile'

export default function Achievements3D({ progress }) {
  const n = achievements.length
  const activeIndex = Math.min(n - 1, Math.floor(progress * n))
  const localProgress = progress * n - activeIndex
  // brief confetti burst right at the start of each achievement's segment
  const burst = localProgress < 0.25

  return (
    <group>
      <CameraRig position={[Math.sin(progress * 3) * 0.5, 1.9, 6]} lookAt={[0, 1.3, -1]} drift={0.05} />
      <GroundPlane color="#120f17" />
      <SpotlightRig color="#e0394a" count={4} radius={6} targetY={1.4} />
      {burst ? (
        <>
          <ParticleField count={180} spread={9} height={7} color="#f5a623" size={0.045} mode="confetti" speed={1.3} />
          <ParticleField count={140} spread={9} height={7} color="#e0394a" size={0.04} mode="confetti" speed={1} />
        </>
      ) : null}
      <Trophy position={[0, -0.1, -1]} scale={1.1} color="#f5a623" />
      <Beacon position={[-1.3, 0, 1.2]} color="#e0394a" scale={0.9} />
    </group>
  )
}

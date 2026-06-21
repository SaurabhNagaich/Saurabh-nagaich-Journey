import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * Saurabh never uploaded a usable character photo or 3D model, so rather
 * than fabricate a literal likeness, the protagonist is represented
 * consistently across every scene as this abstract glowing figure — a
 * silhouette, the way a spotlight would render a person on a stage. It
 * carries the story without pretending to be a photoreal avatar.
 */
export default function Beacon({ position = [0, 0, 0], color = '#f5a623', scale = 1, breathing = true }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current && breathing) {
      const t = state.clock.elapsedTime
      groupRef.current.position.y = position[1] + Math.sin(t * 1.2) * 0.04
    }
  })

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* legs */}
      <mesh position={[-0.1, 0.35, 0]}>
        <capsuleGeometry args={[0.07, 0.5, 4, 8]} />
        <meshStandardMaterial color="#15131c" emissive={color} emissiveIntensity={0.12} />
      </mesh>
      <mesh position={[0.1, 0.35, 0]}>
        <capsuleGeometry args={[0.07, 0.5, 4, 8]} />
        <meshStandardMaterial color="#15131c" emissive={color} emissiveIntensity={0.12} />
      </mesh>
      {/* torso */}
      <mesh position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.18, 0.5, 4, 10]} />
        <meshStandardMaterial color="#1a1722" emissive={color} emissiveIntensity={0.25} />
      </mesh>
      {/* head */}
      <mesh position={[0, 1.42, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color="#1a1722" emissive={color} emissiveIntensity={0.4} />
      </mesh>
      {/* rim light */}
      <pointLight position={[0, 1.1, 0.3]} color={color} intensity={2.2} distance={3} />
    </group>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Trophy({ position = [0, 0, 0], scale = 1, color = '#f5a623' }) {
  const groupRef = useRef()

  useEffect(() => {
    const group = groupRef.current
    if (!group) return

    group.scale.set(0.01, 0.01, 0.01)
    const tl = gsap.timeline()
    tl.to(group.scale, { x: scale, y: scale, z: scale, duration: 0.9, ease: 'back.out(1.7)' })
    const spin = gsap.to(group.rotation, { y: Math.PI * 2, duration: 6, repeat: -1, ease: 'none' })

    return () => {
      tl.kill()
      spin.kill()
    }
  }, [scale])

  return (
    <group ref={groupRef} position={position}>
      {/* base */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.42, 0.5, 0.12, 16]} />
        <meshStandardMaterial color="#2a2733" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* stem */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.6, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} metalness={0.7} roughness={0.25} />
      </mesh>
      {/* cup */}
      <mesh position={[0, 0.95, 0]}>
        <coneGeometry args={[0.36, 0.55, 20, 1, true]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.1}
          metalness={0.75}
          roughness={0.2}
          side={2}
          toneMapped={false}
        />
      </mesh>
      {/* handles */}
      <mesh position={[0.34, 0.85, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.15, 0.035, 10, 24, Math.PI]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[-0.34, 0.85, 0]} rotation={[0, Math.PI, -Math.PI / 2]}>
        <torusGeometry args={[0.15, 0.035, 10, 24, Math.PI]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} metalness={0.7} roughness={0.25} />
      </mesh>
      <pointLight position={[0, 1, 0]} color={color} intensity={3} distance={4} />
    </group>
  )
}

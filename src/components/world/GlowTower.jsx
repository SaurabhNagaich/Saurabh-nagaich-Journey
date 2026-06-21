import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

export default function GlowTower({ position = [0, 0, 0], height = 3, radius = 0.45, color = '#4fd6ff', label = '', sublabel = '' }) {
  const capRef = useRef()

  useFrame((state) => {
    if (capRef.current) {
      const pulse = 0.85 + Math.sin(state.clock.elapsedTime * 1.8 + position[0]) * 0.15
      capRef.current.material.emissiveIntensity = pulse * 1.6
    }
  })

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius * 0.8, radius, height, 10]} />
        <meshStandardMaterial color="#191622" roughness={0.6} metalness={0.4} emissive={color} emissiveIntensity={0.18} />
      </mesh>
      <mesh ref={capRef} position={[0, height + 0.12, 0]}>
        <cylinderGeometry args={[radius * 0.85, radius * 0.85, 0.18, 10]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      <Text
        position={[0, height + 0.7, 0]}
        fontSize={0.22}
        color={color}
        anchorX="center"
        anchorY="bottom"
        maxWidth={2.4}
        textAlign="center"
      >
        {label}
      </Text>
      {sublabel ? (
        <Text position={[0, -0.35, 0]} fontSize={0.16} color="#9b93a0" anchorX="center" anchorY="top">
          {sublabel}
        </Text>
      ) : null}
    </group>
  )
}

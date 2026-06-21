import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function SpotlightRig({ color = '#f5a623', count = 4, radius = 6, targetY = 0.5 }) {
  const lightsRef = useRef([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    lightsRef.current.forEach((light, i) => {
      if (!light) return
      const phase = (i / count) * Math.PI * 2
      light.position.x = Math.sin(t * 0.35 + phase) * radius * 0.4
      light.position.z = Math.cos(t * 0.35 + phase) * radius * 0.4 + 2
      light.target.position.set(0, targetY, 0)
      light.target.updateMatrixWorld()
    })
  })

  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <spotLight
          key={i}
          ref={(el) => (lightsRef.current[i] = el)}
          position={[Math.sin((i / count) * Math.PI * 2) * radius, 6, 4]}
          angle={0.32}
          penumbra={0.6}
          intensity={18}
          distance={20}
          color={color}
        />
      ))}
    </group>
  )
}

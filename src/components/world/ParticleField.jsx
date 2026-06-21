import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * mode:
 *  - 'drift'    : slow ambient float (dust motes, stars)
 *  - 'confetti' : falls + rotates, used for the ceremony scene
 *  - 'rise'     : floats gently upward (embers, hope/aspiration motif)
 */
export default function ParticleField({
  count = 200,
  spread = 12,
  height = 8,
  color = '#f5a623',
  size = 0.05,
  mode = 'drift',
  speed = 1,
}) {
  const pointsRef = useRef()

  const [positions, seeds] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread
      pos[i * 3 + 1] = Math.random() * height - height * 0.3
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread
      seed[i] = Math.random() * Math.PI * 2
    }
    return [pos, seed]
  }, [count, spread, height])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const arr = pointsRef.current.geometry.attributes.position.array
    const t = state.clock.elapsedTime

    for (let i = 0; i < count; i++) {
      const idx = i * 3
      if (mode === 'confetti') {
        arr[idx + 1] -= delta * speed * 1.6
        arr[idx] += Math.sin(t * 0.6 + seeds[i]) * delta * 0.4
        if (arr[idx + 1] < -height * 0.3) {
          arr[idx + 1] = height * 0.8
        }
      } else if (mode === 'rise') {
        arr[idx + 1] += delta * speed * 0.35
        arr[idx] += Math.sin(t * 0.4 + seeds[i]) * delta * 0.15
        if (arr[idx + 1] > height * 0.8) {
          arr[idx + 1] = -height * 0.3
        }
      } else {
        arr[idx] += Math.sin(t * 0.2 + seeds[i]) * delta * 0.06
        arr[idx + 1] += Math.cos(t * 0.15 + seeds[i]) * delta * 0.04
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  )
}

import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Drives a slow, continuous camera move toward `position`/`lookAt`, with an
 * optional gentle idle drift so nothing in the film ever looks like a static
 * screenshot. `progress` (0..1, the current scene's progress) can be used by
 * the caller to vary position/lookAt over time for a real dolly/pan move.
 */
export default function CameraRig({ position = [0, 1.4, 9], lookAt = [0, 1, 0], drift = 0.12, lerp = 0.035 }) {
  const { camera } = useThree()
  const targetPos = useRef(new THREE.Vector3(...position))
  const targetLook = useRef(new THREE.Vector3(...lookAt))
  const currentLook = useRef(new THREE.Vector3(...lookAt))
  const t = useRef(0)

  targetPos.current.set(...position)
  targetLook.current.set(...lookAt)

  useFrame((_, delta) => {
    t.current += delta

    const driftX = Math.sin(t.current * 0.18) * drift
    const driftY = Math.cos(t.current * 0.15) * drift * 0.4

    camera.position.lerp(
      new THREE.Vector3(targetPos.current.x + driftX, targetPos.current.y + driftY, targetPos.current.z),
      lerp
    )
    currentLook.current.lerp(targetLook.current, lerp)
    camera.lookAt(currentLook.current)
  })

  return null
}

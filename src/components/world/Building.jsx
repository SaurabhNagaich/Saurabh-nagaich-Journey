import { useMemo } from 'react'
import { Text } from '@react-three/drei'

/**
 * A minimal, stylized building block — not photoreal, deliberately abstract
 * (a "set piece," like a theater backdrop) so it reads as a building without
 * pretending to be a literal architectural render.
 */
export default function Building({
  position = [0, 0, 0],
  width = 2,
  depth = 2,
  height = 4,
  color = '#1a1722',
  windowColor = '#f5a623',
  label = '',
  litWindows = 0.6,
}) {
  const rows = Math.max(2, Math.round(height / 0.8))
  const cols = Math.max(2, Math.round(width / 0.6))
  const windows = useMemo(() => {
    const list = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (Math.random() > litWindows) continue
        const x = (-width / 2 + 0.4 + c * (width - 0.8) / Math.max(1, cols - 1))
        const y = 0.5 + r * (height - 1) / Math.max(1, rows - 1)
        list.push([x, y])
      }
    }
    return list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, cols, width, height, litWindows])

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.85} metalness={0.15} />
      </mesh>
      {windows.map(([x, y], i) => (
        <mesh key={i} position={[x, y, depth / 2 + 0.01]}>
          <planeGeometry args={[0.22, 0.32]} />
          <meshStandardMaterial color={windowColor} emissive={windowColor} emissiveIntensity={1.2} toneMapped={false} />
        </mesh>
      ))}
      {label ? (
        <Text
          position={[0, height + 0.35, 0]}
          fontSize={0.26}
          color="#f3eee6"
          anchorX="center"
          anchorY="bottom"
          maxWidth={width + 1}
          textAlign="center"
        >
          {label}
        </Text>
      ) : null}
    </group>
  )
}

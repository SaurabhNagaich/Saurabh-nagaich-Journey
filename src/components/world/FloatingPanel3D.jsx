export default function FloatingPanel3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  width = 1.6,
  height = 1,
  color = '#f5a623',
  intensity = 0.9,
  opacity = 0.9,
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={intensity}
          transparent
          opacity={opacity}
          toneMapped={false}
          side={2}
        />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[width * 1.08, height * 1.08]} />
        <meshBasicMaterial color={color} transparent opacity={0.18} side={2} />
      </mesh>
    </group>
  )
}

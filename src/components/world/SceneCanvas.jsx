import { Canvas } from '@react-three/fiber'

export default function SceneCanvas({ bg = '#0b0a0f', fogColor = '#0b0a0f', fogNear = 6, fogFar = 26, children }) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 50, near: 0.1, far: 100, position: [0, 1.4, 9] }}
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
    >
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[fogColor, fogNear, fogFar]} />
      <ambientLight intensity={0.35} />
      {children}
    </Canvas>
  )
}

import { Environment } from "@react-three/drei";

const Lighting = () => {
  return (
    <>
      <ambientLight intensity={0.3} />

      <directionalLight
        position={[4, 6, 3]}
        intensity={2.5}
        color="#FFE0B5"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-normalBias={0.02}
      />

      <directionalLight
        position={[-4, 3, -3]}
        intensity={0.5}
        color="#C5D9FF"
      />

      <Environment preset="apartment" background={false} />
    </>
  )
}

export default Lighting

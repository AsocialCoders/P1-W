import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import {
  OrbitControls,
  Loader,
  Center,
	Effects
} from "@react-three/drei"

import { AgXToneMapping } from "three"
import Room from "./room"
import Lighting from "./lighting"


export default function Scene() {
  return (
    <>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [-4, 2, 5],
          fov: 40,
					near: 0.1,
					far: 100
        }}
        gl={{
					alpha: true,
          antialias: true,
          toneMapping: AgXToneMapping,
          toneMappingExposure: 5 
        }}
      >
        <Suspense fallback={null}>
          <Lighting />

          <Center>
            <Room />
          </Center>

          <Effects />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={true}
        />
      </Canvas>

      <Loader />
    </>
  )
}

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import {
  OrbitControls,
  Loader,
  Center,
	Effects
} from "@react-three/drei"

import { AgXToneMapping } from "three"
import Lighting from "./lighting"
import Llama from "./llama"

export default function SceneLoader() {
  return (
    <div className="h-92">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 2, 4],
          fov: 35,
					near: 0.1,
					far: 50 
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
            <Llama />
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
    </div>
  )
}

import { useEffect, useMemo} from "react"
import { useAnimations, useGLTF} from "@react-three/drei"
import { Mesh} from "three"
import {useLlamaLoaderAnimations} from "#/hooks/useLlamaLoaderAnimations"

export default function Llama() {
  const { scene, animations } = useGLTF(
    "/models/llama.glb"
  )

	const { actions } = useAnimations(
    animations,
    scene
  )

  useLlamaLoaderAnimations(actions)

  const llama = useMemo(
    () => scene.getObjectByName("Llama"),
    [scene]
  )

  useEffect(() => {
    scene.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = true
        object.receiveShadow = true
      }
    })

    console.log(
      "Animations:",
      animations.map((animation) => animation.name)
    )

    if (!llama) {
      console.warn(
        "Llama was not found"
      )
    }
  }, [scene, animations, llama])

  return (
    <primitive
      object={scene}
    />
  )
}

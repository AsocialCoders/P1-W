import {
  useEffect,
  useMemo,
  useRef
} from "react"

import {
  useGLTF,
  useAnimations
} from "@react-three/drei"

import {
  Mesh,
  Box3,
  Vector3,
  Object3D
} from "three"

import {
  useLlamaAnimations
} from "../../hooks/useLlamaAnimations"
import {useThree, type ThreeEvent} from "@react-three/fiber"

export default function Room() {
  const { scene, animations } = useGLTF(
    "/models/procto.glb"
  )

  const { camera } = useThree()

  const { actions, mixer } = useAnimations(
    animations,
    scene
  )

  const { playTurn } = useLlamaAnimations(
    actions,
    mixer
  )

  const llama = useMemo(
    () => scene.getObjectByName("Llama"),
    [scene]
  )

  const bounds = useMemo(() => new Box3(), [])
  const center = useMemo(() => new Vector3(), [])
  const hit = useMemo(() => new Vector3(), [])

  const isHovering = useRef(false)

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

  const belongsToLlama = (
    object: Object3D
  ): boolean => {
    let current: Object3D | null = object

    while (current) {
      if (current === llama) {
        return true
      }

      current = current.parent
    }

    return false
  }

  const handlePointerMove = (
    event: ThreeEvent<PointerEvent>
  ) => {
    if (!llama || !belongsToLlama(event.object)) {
      isHovering.current = false
      return
    }

    event.stopPropagation()

    if (isHovering.current) return

    isHovering.current = true

    bounds.setFromObject(llama)
    bounds.getCenter(center)

    center.project(camera)

    hit.copy(event.point).project(camera)

    const direction =
      hit.x < center.x ? "left" : "right"

    playTurn(direction)
  }

  const handlePointerOut = () => {
    isHovering.current = false
  }

  return (
    <primitive
      object={scene}
      onPointerMove={handlePointerMove}
      onPointerOut={handlePointerOut}
    />
  )
}

useGLTF.preload("/models/procto.glb")

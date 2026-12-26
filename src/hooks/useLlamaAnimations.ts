import { useCallback, useEffect, useRef } from "react"
import {
  AnimationAction,
  AnimationMixer,
  LoopOnce,
  LoopRepeat
} from "three"

export type TurnDirection = "left" | "right"

type Actions = Record<string, AnimationAction | null>

export function useLlamaAnimations(
  actions: Actions,
  mixer: AnimationMixer
) {
  const isReacting = useRef(false)

  const currentAction = useRef<AnimationAction | null>(
    null
  )

  const transitionDuration = 0.25

  const playIdle = useCallback(() => {
    const idle = actions["Relaxing"]

    if (!idle) return

    const previous = currentAction.current

    idle.reset()
    idle.setLoop(LoopRepeat, Infinity)
    idle.setEffectiveTimeScale(1)
    idle.setEffectiveWeight(1)
    idle.play()

    if (previous && previous !== idle) {
      previous.crossFadeTo(
        idle,
        transitionDuration,
        false
      )
    }

    currentAction.current = idle
  }, [actions])

  const playTurn = useCallback(
    (direction: TurnDirection): boolean => {
      if (isReacting.current) return false

      const animationName =
        direction === "left"
          ? "TurningLeft"
          : "TurningRight"

      const next = actions[animationName]

      if (!next) {
        console.warn(
          `Animation not found: ${animationName}`
        )

        return false
      }

      isReacting.current = true

      const previous = currentAction.current

      next.reset()
      next.setLoop(LoopOnce, 1)
      next.clampWhenFinished = true
      next.setEffectiveTimeScale(1)
      next.setEffectiveWeight(1)
      next.play()

      if (previous && previous !== next) {
        previous.crossFadeTo(
          next,
          transitionDuration,
          false
        )
      }

      currentAction.current = next

      return true
    },
    [actions]
  )

  useEffect(() => {
    playIdle()

    const handleFinished = (
      event: { action: AnimationAction }
    ) => {
      if (event.action !== currentAction.current) {
        return
      }

      playIdle()
      isReacting.current = false
    }

    mixer.addEventListener(
      "finished",
      handleFinished
    )

    return () => {
      mixer.removeEventListener(
        "finished",
        handleFinished
      )

      mixer.stopAllAction()

      currentAction.current = null
      isReacting.current = false
    }
  }, [mixer, playIdle])

  return {
    playTurn,
    isReacting
  }
}

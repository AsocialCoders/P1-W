import { useEffect } from "react"
import {
  AnimationAction,
  LoopRepeat
} from "three"

type Actions = Record<string, AnimationAction | null>

export function useLlamaLoaderAnimations(
  actions: Actions,
) {
  useEffect(() => {
    const idle = actions["Standby"]

    if (!idle) {
      console.warn("Standby animation was not found")
      return
    }

    idle.reset()
    idle.setLoop(LoopRepeat, Infinity)
    idle.setEffectiveTimeScale(0.29)
    idle.setEffectiveWeight(1)
    idle.play()

    return () => {
      idle.stop()
    }
  }, [actions])
}

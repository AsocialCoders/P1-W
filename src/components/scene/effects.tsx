import {
  EffectComposer,
  N8AO
} from "@react-three/postprocessing"

const Effects = () => {
  return (
    <EffectComposer multisampling={0}>
      <N8AO
        aoRadius={0.5}
        intensity={1.5}
      />
    </EffectComposer>
  )
}

export default Effects

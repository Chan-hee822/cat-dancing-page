import Layout from './components/Layout'
import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { useAnimation } from './hooks/useAnimation'

export default function App() {
  const { isPlaying, toggle, speed, changeSpeed, speedMultiplier } = useAnimation()

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} speed={speed} speedMultiplier={speedMultiplier} />
      <AnimationControls
        isPlaying={isPlaying}
        toggle={toggle}
        speed={speed}
        changeSpeed={changeSpeed}
      />
    </Layout>
  )
}

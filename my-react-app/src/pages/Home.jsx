import PrismaticBurst from '../components/PrismaticBurst'
import ASCIIText from '../components/ASCIIText'
import FloatingIslands from '../components/FloatingIslands'

function Home() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <PrismaticBurst
        animationType="rotate3d"
        intensity={5}
        speed={0.25}
        distort={10}
        paused={false}
        offset={{ x: 0, y: 0 }}
        hoverDampness={0.25}
        rayCount={21}
        mixBlendMode="lighten"
        colors={['#ff007a', '#4d3dff', '#ffffff']}
      />
      <FloatingIslands />
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none'
      }}>
        <ASCIIText text='airbag' enableWaves={true} asciiFontSize={8} />
      </div>
    </div>
  )
}

export default Home
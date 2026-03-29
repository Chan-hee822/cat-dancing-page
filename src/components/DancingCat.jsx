import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

export default function DancingCat({ isPlaying, speed, speedMultiplier }) {
  const duration = speedMultiplier[speed]

  const style = {
    '--dance-duration': `${duration}s`,
    animationPlayState: isPlaying ? 'running' : 'paused',
  }

  return (
    <div className="cat-stage">
      <div className="cat-shadow" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }} />
      <div className="cat-wrapper" style={style}>
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
        />
        {/* 음표 파티클 */}
        {isPlaying && (
          <div className="music-notes" aria-hidden="true">
            <span className="note note-1">♪</span>
            <span className="note note-2">♫</span>
            <span className="note note-3">♩</span>
            <span className="note note-4">♬</span>
          </div>
        )}
      </div>
    </div>
  )
}

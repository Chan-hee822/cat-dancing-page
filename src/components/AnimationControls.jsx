import '../styles/controls.css'

export default function AnimationControls({ isPlaying, toggle, speed, changeSpeed }) {
  const speeds = [
    { key: 'slow', label: '느리게', emoji: '🐢' },
    { key: 'normal', label: '보통', emoji: '😺' },
    { key: 'fast', label: '빠르게', emoji: '🚀' },
  ]

  return (
    <div className="controls" role="group" aria-label="애니메이션 제어">
      <button
        className={`btn-play ${isPlaying ? 'playing' : 'paused'}`}
        onClick={toggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="speed-controls" role="group" aria-label="속도 조절">
        {speeds.map(({ key, label, emoji }) => (
          <button
            key={key}
            className={`btn-speed ${speed === key ? 'active' : ''}`}
            onClick={() => changeSpeed(key)}
            aria-pressed={speed === key}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  )
}

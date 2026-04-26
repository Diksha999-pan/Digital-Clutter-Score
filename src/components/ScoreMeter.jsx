const radius = 94
const circumference = 2 * Math.PI * radius

function ScoreMeter({ score, meter }) {
  const dashOffset = circumference - (score / 100) * circumference

  return (
    <div
      className="meter-card"
      style={{
        '--accent': meter.accent,
        '--glow': meter.glow,
        '--progress': dashOffset,
        '--circumference': circumference,
      }}
    >
      <div className="meter-wrap" aria-label={`Clutter score ${score} out of 100`}>
        <svg className="score-meter" viewBox="0 0 240 240" role="img">
          <circle className="meter-track" cx="120" cy="120" r={radius} />
          <circle className="meter-progress" cx="120" cy="120" r={radius} />
        </svg>

        <div className="meter-center">
          <span className="emoji" aria-hidden="true">
            {meter.emoji}
          </span>
          <strong>{score}</strong>
          <span className="meter-total">/ 100</span>
        </div>
      </div>

      <div className="meter-caption">
        <span className="level-pill">{meter.level}</span>
        <p>{meter.message}</p>
      </div>
    </div>
  )
}

export default ScoreMeter

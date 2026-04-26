function InputCard({ input, value, onChange }) {
  return (
    <label className="input-card">
      <div className="input-copy">
        <span>{input.label}</span>
        <p>{input.hint}</p>
      </div>

      <div className="input-control">
        <output>{value}</output>
        <input
          type="range"
          min="0"
          max={input.max}
          step={input.step}
          value={value}
          onChange={(event) => onChange(input.key, event.target.value)}
        />
      </div>
    </label>
  )
}

export default InputCard

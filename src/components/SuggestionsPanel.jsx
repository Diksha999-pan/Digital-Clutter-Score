function SuggestionsPanel({ suggestions }) {
  return (
    <section className="suggestions-card" aria-live="polite">
      <div className="suggestions-head">
        <span className="spark">Spark</span>
        <h2>Next little wins</h2>
      </div>

      <div className="suggestions-list">
        {suggestions.map((suggestion) => (
          <article className="suggestion" key={suggestion}>
            <span className="suggestion-dot" aria-hidden="true"></span>
            <p>{suggestion}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SuggestionsPanel

import { useMemo, useState } from 'react'
import HeaderBadge from './components/HeaderBadge'
import InputCard from './components/InputCard'
import ScoreMeter from './components/ScoreMeter'
import SuggestionsPanel from './components/SuggestionsPanel'
import { clutterInputs, initialValues } from './data/clutterConfig'
import {
  calculateClutterScore,
  getMeterState,
  getSuggestions,
} from './utils/clutterScore'
import './App.css'

function App() {
  const [values, setValues] = useState(initialValues)

  const score = useMemo(() => calculateClutterScore(values), [values])
  const meter = useMemo(() => getMeterState(score), [score])
  const suggestions = useMemo(() => getSuggestions(values), [values])

  const updateValue = (key, nextValue) => {
    setValues((current) => ({
      ...current,
      [key]: Number(nextValue),
    }))
  }

  return (
    <main className="app-shell">
      <section className="score-stage">
        <HeaderBadge />
        <h1>Turn cleanup into a tiny feel-good ritual.</h1>
        <p className="intro">
          Slide your counts, watch the meter react, and pick one simple action
          to clear your space.
        </p>

        <ScoreMeter meter={meter} score={score} />

        <section className="input-stack" aria-label="Clutter inputs">
          {clutterInputs.map((input) => (
            <InputCard
              key={input.key}
              input={input}
              value={values[input.key]}
              onChange={updateValue}
            />
          ))}
        </section>

        <SuggestionsPanel suggestions={suggestions} />
      </section>
    </main>
  )
}

export default App

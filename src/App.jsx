import { useState } from "react"
import { situations, styles, generateExcuse } from "./data"

function App() {
  const [situation, setSituation] = useState("late")
  const [style, setStyle] = useState("corporate")
  const [result, setResult] = useState(() =>
    generateExcuse("late", "corporate"),
  )
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setCopied(false)

    window.setTimeout(() => {
      setResult(generateExcuse(situation, style))
      setIsGenerating(false)
    }, 550)
  }

  const handleCopy = async () => {
    const content = `Excuse-o-Matic Incident ${result.incidentId}\n\n${result.text}\n\nPlausibility: ${result.score}% — ${result.verdict}`

    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
    } catch {
      alert("Copy failed. Select and copy the text manually.")
    }
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">PROFESSIONALLY IRRESPONSIBLE</p>
        <h1>
          Excuse-o<span>-</span>Matic
        </h1>
        <p className="hero-copy">
          Generate high-quality nonsense for low-quality situations.
        </p>
      </header>

      <main className="layout">
        <section className="control-panel">
          <div className="control-group">
            <p className="section-label">What happened?</p>

            <div className="choice-grid">
              {situations.map((item) => (
                <button
                  key={item.id}
                  className={`choice ${situation === item.id ? "selected" : ""}`}
                  onClick={() => setSituation(item.id)}
                >
                  <span>{item.emoji}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <p className="section-label">Choose your excuse style</p>

            <div className="choice-grid">
              {styles.map((item) => (
                <button
                  key={item.id}
                  className={`choice ${style === item.id ? "selected" : ""}`}
                  onClick={() => setStyle(item.id)}
                >
                  <span>{item.emoji}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            className="generate-button"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? "Contacting imaginary legal team..." : "Generate excuse"}
          </button>
        </section>

        <section className="result-area">
          <article className={`incident-card ${isGenerating ? "loading" : ""}`}>
            <div className="card-header">
              <span className="stamp">ENTERTAINMENT ONLY</span>
              <span className="incident-id">{result.incidentId}</span>
            </div>

            <p className="card-kicker">OFFICIAL INCIDENT SUMMARY</p>

            <blockquote>{result.text}</blockquote>

            <div className="plausibility">
              <div className="score-row">
                <span>Plausibility meter</span>
                <strong>{result.score}%</strong>
              </div>

              <div className="score-track">
                <span style={{ width: `${result.score}%` }} />
              </div>

              <p>{result.verdict}</p>
            </div>

            <button className="copy-button" onClick={handleCopy}>
              {copied ? "Copied to clipboard" : "Copy excuse"}
            </button>
          </article>

          <p className="disclaimer">
            For comedy, group chats, and imaginary HR departments only.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
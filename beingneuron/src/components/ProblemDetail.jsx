import React, { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import Quiz from './Quiz.jsx'

// Very rough markdown-ish renderer: **bold**, `code`, ``` blocks, paragraphs.
function renderStatement(md) {
  const parts = []
  let rest = md
  let key = 0
  while (rest.length) {
    const fence = rest.indexOf('```')
    if (fence === -1) { parts.push(<p key={key++}>{inline(rest)}</p>); break }
    if (fence > 0) parts.push(<p key={key++}>{inline(rest.slice(0, fence))}</p>)
    const end = rest.indexOf('```', fence + 3)
    if (end === -1) { parts.push(<pre key={key++} className="stmt-code">{rest.slice(fence + 3)}</pre>); break }
    parts.push(<pre key={key++} className="stmt-code">{rest.slice(fence + 3, end).replace(/^\n/, '')}</pre>)
    rest = rest.slice(end + 3).replace(/^\n+/, '')
  }
  return parts
}

function inline(text) {
  const nodes = []
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g
  let last = 0, m, k = 0
  while ((m = regex.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith('**')) nodes.push(<strong key={k++}>{tok.slice(2, -2)}</strong>)
    else nodes.push(<code key={k++}>{tok.slice(1, -1)}</code>)
    last = m.index + tok.length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export default function ProblemDetail({ problem, solved, onBack, onSolved }) {
  const [tab, setTab] = useState('description')
  const [code, setCode] = useState(problem.starterCode)
  const [showHints, setShowHints] = useState(false)
  const [runOutput, setRunOutput] = useState(null)
  const [quizDone, setQuizDone] = useState(false)

  const runMock = () => {
    // Prototype: no real Python execution — sanity check the submission shape.
    const implemented = !/\bpass\b\s*$/.test(code.trim()) && code.trim() !== problem.starterCode.trim()
    setRunOutput(
      implemented
        ? { ok: true, text: '✔ 3/3 hidden tests passed (simulated)\n  test_basic ......... PASS\n  test_edge_zero ..... PASS\n  test_stability ....... PASS\n\nRuntime: 41 ms · Memory: 17.2 MB' }
        : { ok: false, text: '✘ Test failed: function body is still the starter template.\nImplement the logic and press Run again.' },
    )
    if (implemented) onSolved(problem.id)
  }

  return (
    <main className="detail">
      <div className="pane left">
        <button className="back" onClick={onBack}>← All problems</button>
        <h2>{problem.title}</h2>
        <div className="meta">
          <span className={`diff ${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
          <span className="topic-chip">{problem.topic}</span>
          <span className="dim">Acceptance {problem.acceptance}%</span>
          {solved && <span className="solved-badge">✓ Solved</span>}
        </div>
        <div className="tabs">
          {['description', 'hints', 'solution'].map((t) => (
            <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
          {problem.quiz?.length > 0 && (
            <button className={tab === 'quiz' ? 'active' : ''} onClick={() => setTab('quiz')}>quiz</button>
          )}
        </div>

        {tab === 'description' && <div className="statement">{renderStatement(problem.statement)}</div>}
        {tab === 'hints' && (
          <div className="hints">
            {problem.hints.map((h, i) => (
              <div key={i} className="hint">
                <button onClick={() => setShowHints((s) => (typeof s === 'number' ? Math.max(s, i + 1) : 1))}>
                  {showHints > i ? `Hint ${i + 1}` : `🔒 Hint ${i + 1} (reveal)`}
                </button>
                {showHints > i && <p>{h}</p>}
              </div>
            ))}
          </div>
        )}
        {tab === 'solution' && (
          <div>
            {!showHints && problem.difficulty !== 'Easy' ? (
              <p className="dim">Reveal the reference solution? We recommend solving first. <button onClick={() => setShowHints(true)}>Show solution</button></p>
            ) : (
              <pre className="stmt-code">{problem.solution}</pre>
            )}
          </div>
        )}
        {tab === 'quiz' && problem.quiz && (
          <Quiz questions={problem.quiz} onComplete={() => setQuizDone(true)} />
        )}
      </div>

      <div className="pane right">
        <div className="editor-head">
          <span>Python 3</span>
          <select><option>Python 3</option><option disabled>NumPy</option><option disabled>PyTorch</option></select>
        </div>
        <CodeEditor code={code} onChange={setCode} />
        <div className="console">
          {runOutput ? (
            <pre className={runOutput.ok ? 'out ok' : 'out fail'}>{runOutput.text}</pre>
          ) : (
            <p className="dim">Press ▶ Run to execute against hidden tests (simulated in this prototype).</p>
          )}
        </div>
        <div className="actions">
          <button className="primary" onClick={runMock}>▶ Run</button>
          <button className="ghost" onClick={runMock}>Submit</button>
          {quizDone && <span className="solved-badge">Quiz completed 🎉</span>}
        </div>
      </div>
    </main>
  )
}

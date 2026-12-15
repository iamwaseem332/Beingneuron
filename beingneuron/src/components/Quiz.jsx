import React, { useState } from 'react'

export default function Quiz({ questions, onComplete }) {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const q = questions[idx]

  if (done) {
    return (
      <div className="quiz done">
        <h3>Quiz complete — {score}/{questions.length} correct</h3>
        <p className="dim">{score === questions.length ? 'Textbook intuition. 🔥' : 'Review the explanations and retry anytime.'}</p>
        <button className="primary" onClick={() => onComplete()}>Mark quiz practiced</button>
      </div>
    )
  }

  const choose = (i) => {
    if (picked !== null) return
    setPicked(i)
    if (i === q.answer) setScore((s) => s + 1)
  }

  return (
    <div className="quiz">
      <p className="quiz-q">{idx + 1}. {q.q}</p>
      <div className="quiz-opts">
        {q.options.map((opt, i) => {
          let cls = 'opt'
          if (picked !== null) {
            if (i === q.answer) cls += ' correct'
            else if (i === picked) cls += ' wrong'
          }
          return <button key={i} className={cls} onClick={() => choose(i)}>{opt}</button>
        })}
      </div>
      {picked !== null && (
        <>
          <p className={`explain ${picked === q.answer ? 'good' : 'bad'}`}>
            {picked === q.answer ? '✔ Correct. ' : '✘ Not quite. '}{q.explain}
          </p>
          <button className="primary" onClick={() => {
            if (idx + 1 < questions.length) { setIdx(idx + 1); setPicked(null) }
            else setDone(true)
          }}>
            {idx + 1 < questions.length ? 'Next question →' : 'Finish quiz'}
          </button>
        </>
      )}
    </div>
  )
}

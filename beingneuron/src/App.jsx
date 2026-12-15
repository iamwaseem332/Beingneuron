import React, { useMemo, useState } from 'react'
import { PROBLEMS } from './data/problems.js'
import ProblemList from './components/ProblemList.jsx'
import ProblemDetail from './components/ProblemDetail.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Navbar from './components/Navbar.jsx'

export default function App() {
  const [view, setView] = useState('problems') // problems | leaderboard
  const [selectedId, setSelectedId] = useState(null)
  const [solved, setSolved] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('bn-solved') || '["bn-001","bn-004","bn-009"]')) }
    catch { return new Set(['bn-001', 'bn-004', 'bn-009']) }
  })

  const markSolved = (id) => {
    setSolved((prev) => {
      const next = new Set(prev)
      next.add(id)
      localStorage.setItem('bn-solved', JSON.stringify([...next]))
      return next
    })
  }

  const current = useMemo(() => PROBLEMS.find((p) => p.id === selectedId), [selectedId])

  return (
    <div className="app">
      <Navbar view={view} setView={setView} solvedCount={solved.size} total={PROBLEMS.length} />
      {view === 'problems' && !current && (
        <ProblemList problems={PROBLEMS} solved={solved} onOpen={setSelectedId} />
      )}
      {view === 'problems' && current && (
        <ProblemDetail problem={current} solved={solved.has(current.id)} onBack={() => setSelectedId(null)} onSolved={markSolved} />
      )}
      {view === 'leaderboard' && <Leaderboard solved={solved} />}
      <footer className="footer">BeingNeuron prototype · LeetCode-style practice for machine learning</footer>
    </div>
  )
}

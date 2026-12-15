import React from 'react'

export default function Navbar({ view, setView, solvedCount, total }) {
  return (
    <header className="nav">
      <div className="nav-brand" onClick={() => setView('problems')}>
        <span className="logo">🧠</span>
        <span className="brand-name">Being<span className="accent">Neuron</span></span>
      </div>
      <nav className="nav-links">
        <button className={view === 'problems' ? 'active' : ''} onClick={() => setView('problems')}>Problems</button>
        <button className={view === 'leaderboard' ? 'active' : ''} onClick={() => setView('leaderboard')}>Leaderboard</button>
        <button className="disabled" title="coming soon in prototype">Contests</button>
        <button className="disabled" title="coming soon in prototype">Discuss</button>
      </nav>
      <div className="nav-right">
        <span className="streak">🔥 4-day streak</span>
        <span className="solved-pill">{solvedCount}/{total} solved</span>
        <div className="avatar">W</div>
      </div>
    </header>
  )
}

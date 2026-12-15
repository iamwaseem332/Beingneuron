import React from 'react'
import { PROBLEMS } from '../data/problems.js'

const EARNED = { Easy: 10, Medium: 25, Hard: 50 }

const FAKE_USERS = [
  { name: 'grad_witch', pts: 840, streak: 31 },
  { name: 'adam optimizer', pts: 795, streak: 22 },
  { name: 'relu_ranger', pts: 690, streak: 18 },
  { name: 'bayes_case', pts: 615, streak: 12 },
  { name: 'xg_boosted', pts: 540, streak: 9 },
  { name: 'nan_loss', pts: 480, streak: 7 },
  { name: 'kv_cache', pts: 410, streak: 5 },
]

export default function Leaderboard({ solved }) {
  const myPts = PROBLEMS.filter((p) => solved.has(p.id)).reduce((a, p) => a + EARNED[p.difficulty], 0) + 120 // +120 practice bonus
  const rows = [...FAKE_USERS, { name: 'you (prototype)', pts: myPts, streak: 4, me: true }].sort((a, b) => b.pts - a.pts)

  return (
    <main className="list-page">
      <section className="hero small">
        <h1>Global Leaderboard</h1>
        <p>Easy = 10 pts · Medium = 25 pts · Hard = 50 pts · Streak bonuses coming soon.</p>
      </section>
      <table className="problem-table lb">
        <thead>
          <tr><th>#</th><th>User</th><th>Points</th><th>🔥 Streak</th></tr>
        </thead>
        <tbody>
          {rows.map((u, i) => (
            <tr key={u.name} className={u.me ? 'me-row' : ''}>
              <td className="dim">{i + 1}</td>
              <td>{i < 3 ? ['🥇', '🥈', '🥉'][i] : ''} <b>{u.name}</b>{u.me && ' ← you'}</td>
              <td>{u.pts}</td>
              <td className="dim">{u.streak} days</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

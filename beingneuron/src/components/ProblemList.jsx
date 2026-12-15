import React, { useMemo, useState } from 'react'
import { TOPICS } from '../data/problems.js'

const DIFF_ORDER = { Easy: 0, Medium: 1, Hard: 2 }

export default function ProblemList({ problems, solved, onOpen }) {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All')
  const [diff, setDiff] = useState('All')
  const [status, setStatus] = useState('All')

  const filtered = useMemo(() => {
    return problems
      .filter((p) => (topic === 'All' || p.topic === topic))
      .filter((p) => (diff === 'All' || p.difficulty === diff))
      .filter((p) => (status === 'All' || (status === 'Solved' ? solved.has(p.id) : !solved.has(p.id))))
      .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty])
  }, [problems, query, topic, diff, status, solved])

  return (
    <main className="list-page">
      <section className="hero">
        <h1>Sharpen your ML intuition, one problem at a time.</h1>
        <p>LeetCode-style drills for machine learning — implement backprop, fix data leakage, derive attention, all from scratch.</p>
      </section>

      <section className="toolbar">
        <input
          className="search"
          placeholder="Search problems…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>All</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={diff} onChange={(e) => setDiff(e.target.value)}>
          <option>All</option><option>Easy</option><option>Medium</option><option>Hard</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>All</option><option>Solved</option><option>Unsolved</option>
        </select>
      </section>

      <table className="problem-table">
        <thead>
          <tr>
            <th style={{ width: 32 }}></th>
            <th>Title</th>
            <th>Topic</th>
            <th>Difficulty</th>
            <th>Acceptance</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p, i) => (
            <tr key={p.id} onClick={() => onOpen(p.id)}>
              <td className="dim">{solved.has(p.id) ? '✅' : `${i + 1}`}</td>
              <td>
                <span className="ptitle">{p.title}</span>
                <div className="ptags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </td>
              <td><span className="topic-chip">{p.topic}</span></td>
              <td><span className={`diff ${p.difficulty.toLowerCase()}`}>{p.difficulty}</span></td>
              <td className="dim">{p.acceptance}%</td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan={5} className="empty">No problems match those filters.</td></tr>
          )}
        </tbody>
      </table>
    </main>
  )
}

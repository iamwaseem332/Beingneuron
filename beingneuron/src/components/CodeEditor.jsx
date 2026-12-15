import React, { useRef } from 'react'

// Lightweight textarea-based editor with a line-number gutter.
// (Real prototype would drop in CodeMirror/Monaco.)
export default function CodeEditor({ code, onChange }) {
  const taRef = useRef(null)
  const gutterRef = useRef(null)
  const lines = code.split('\n').length

  const syncScroll = () => {
    if (gutterRef.current && taRef.current) {
      gutterRef.current.scrollTop = taRef.current.scrollTop
    }
  }

  return (
    <div className="editor">
      <div className="gutter" ref={gutterRef}>
        {Array.from({ length: lines }, (_, i) => <div key={i}>{i + 1}</div>)}
      </div>
      <textarea
        ref={taRef}
        spellCheck="false"
        value={code}
        onChange={(e) => onChange(e.target.value)}
        onScroll={syncScroll}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault()
            const t = e.target
            const s = t.selectionStart
            onChange(code.slice(0, s) + '    ' + code.slice(t.selectionEnd))
            requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 4 })
          }
        }}
      />
    </div>
  )
}

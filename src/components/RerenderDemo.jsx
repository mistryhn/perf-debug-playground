import { useState, memo } from 'react'

// This child is expensive-ish on purpose (a small artificial delay in render)
// so it's easy to spot in the Profiler's flame chart.
function ExpensiveChild({ label }) {
  const start = performance.now()
  while (performance.now() - start < 4) {
    // busy-wait to simulate real render cost
  }
  return <div className="row">{label} <span className="badge">rendered</span></div>
}

// Memoized version: only re-renders when its own props change.
const MemoExpensiveChild = memo(ExpensiveChild)

export default function RerenderDemo() {
  const [count, setCount] = useState(0)
  const [useMemoization, setUseMemoization] = useState(false)

  const Child = useMemoization ? MemoExpensiveChild : ExpensiveChild

  return (
    <div>
      <div className="hint">
        1) Open React DevTools → Profiler tab → click the record button.
        2) Click "Increment" a few times, then stop recording.
        3) With memoization OFF, every child re-renders on every click even
           though their props never changed — you'll see them all lit up
           in the flame chart. Toggle memoization ON and re-record: only
           the counter itself updates.
      </div>
      <p>Count: <strong>{count}</strong></p>
      <button className="action" onClick={() => setCount(c => c + 1)}>
        Increment (causes parent re-render)
      </button>
      <button className="action" onClick={() => setUseMemoization(v => !v)}>
        Memoization: {useMemoization ? 'ON' : 'OFF'}
      </button>

      <div style={{ marginTop: 16 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <Child key={i} label={`Child #${i}`} />
        ))}
      </div>
    </div>
  )
}

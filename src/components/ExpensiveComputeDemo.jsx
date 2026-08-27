import { useState, useMemo } from 'react'

// Deliberately slow, naive recursive fibonacci — good for generating a
// visible "long task" in the browser Performance panel's main thread.
function slowFib(n) {
  if (n <= 1) return n
  return slowFib(n - 1) + slowFib(n - 2)
}

export default function ExpensiveComputeDemo() {
  const [n, setN] = useState(32)
  const [useMemoized, setUseMemoized] = useState(false)
  const [tick, setTick] = useState(0) // unrelated state, to trigger re-renders

  // BUG (when toggle is off): recalculated on every render, including
  // when only `tick` changes and `n` didn't.
    
  const unmemoized = !useMemoized ? slowFib(n) : null
  const memoizedValue = useMemo(() => slowFib(n), [n])
  const memoized = useMemoized ? memoizedValue : null
  const result = useMemoized ? memoized : unmemoized
  

  return (
    <div>
      <div className="hint">
        1) Open Chrome DevTools → Performance panel → click Record.
        2) Click "Re-render (unrelated state)" a couple of times, stop
           recording. With memoization OFF you'll see a big yellow "long
           task" block for slowFib on every click, even though `n` never
           changed. Turn memoization ON and record again — the unrelated
           re-render becomes instant.
      </div>
      <p>n = {n}, tick = {tick}</p>
      <input
        type="range" min="20" max="36" value={n}
        onChange={e => setN(Number(e.target.value))}
      />
      <div style={{ marginTop: 12 }}>
        <button className="action" onClick={() => setTick(t => t + 1)}>
          Re-render (unrelated state)
        </button>
        <button className="action" onClick={() => setUseMemoized(v => !v)}>
          useMemo: {useMemoized ? 'ON' : 'OFF'}
        </button>
      </div>
      <p>fib({n}) = <strong>{result}</strong></p>
    </div>
  )
}

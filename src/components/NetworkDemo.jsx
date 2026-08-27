import { useState } from 'react'

const ENDPOINTS = [
  'https://jsonplaceholder.typicode.com/users',
  'https://jsonplaceholder.typicode.com/posts',
  'https://jsonplaceholder.typicode.com/comments',
  'https://jsonplaceholder.typicode.com/albums',
]

export default function NetworkDemo() {
  const [log, setLog] = useState([])
  const [loading, setLoading] = useState(false)

  const addLog = (msg) => setLog(l => [...l, `${(performance.now() / 1000).toFixed(2)}s — ${msg}`])

  // BUG: sequential requests, each waiting for the previous to finish —
  // a classic "waterfall" you'll see as a staircase in the Network tab.
  async function loadWaterfall() {
    setLog([])
    setLoading(true)
    for (const url of ENDPOINTS) {
      addLog(`fetching ${url}`)
      const res = await fetch(url)
      await res.json()
      addLog(`done ${url}`)
    }
    setLoading(false)
  }

  // FIX: fire all requests at once, let the browser parallelize them.
  async function loadParallel() {
    setLog([])
    setLoading(true)
    addLog('firing all requests in parallel')
    await Promise.all(
      ENDPOINTS.map(async url => {
        const res = await fetch(url)
        await res.json()
        addLog(`done ${url}`)
      })
    )
    setLoading(false)
  }

  // Also useful for Network tab: loading several large, uncompressed images.
  function loadImages() {
    setLog([])
    for (let i = 0; i < 6; i++) {
      const img = new Image()
      img.onload = () => addLog(`image ${i} loaded (${img.naturalWidth}x${img.naturalHeight})`)
      img.src = `https://picsum.photos/id/${i + 10}/1600/1200`
    }
  } 

  return (
    <div>
      <div className="hint">
        1) Open DevTools → Network tab, keep it open.
        2) Click "Waterfall load" — watch requests stack up one after
           another (a staircase pattern, higher total time).
        3) Clear the log, click "Parallel load" — same 4 requests, but
           they overlap and finish sooner. Compare the "Finish" time at
           the bottom of the Network panel.
        4) "Load large images" shows heavy, uncompressed payloads — check
           the Size and Time columns, and try throttling to "Slow 3G".
      </div>
      <button className="action" onClick={loadWaterfall} disabled={loading}>
        Waterfall load (sequential)
      </button>
      <button className="action" onClick={loadParallel} disabled={loading}>
        Parallel load (Promise.all)
      </button>
      <button className="action" onClick={loadImages}>
        Load large images
      </button>

      <div className="list-box" style={{ marginTop: 12, padding: 8 }}>
        {log.length === 0 && <p style={{ color: '#64748b' }}>No requests yet.</p>}
        {log.map((line, i) => <div key={i} style={{ fontSize: 12 }}>{line}</div>)}
      </div>
    </div>
  )
}

import { useState, useMemo, useRef } from 'react'

const ITEM_COUNT = 8000
const ROW_HEIGHT = 28
const VIEWPORT_HEIGHT = 300

function makeItems() {
  return Array.from({ length: ITEM_COUNT }, (_, i) => ({
    id: i,
    label: `Item #${i} — ${Math.random().toString(36).slice(2, 8)}`,
  }))
}

export default function BigListDemo() {
  const items = useMemo(makeItems, [])
  const [virtualized, setVirtualized] = useState(false)
  const [scrollTop, setScrollTop] = useState(0)
  const containerRef = useRef(null)

  // Naive approach: render all 8000 rows into the DOM regardless of
  // what's visible. Heavy on both render time and memory.
  const allRows = items

  // Windowed approach: only render the rows currently in (or near) the
  // visible viewport, using scrollTop to figure out the range.
  const visibleRange = useMemo(() => {
    const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - 5)
    const end = Math.min(items.length, start + Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 10)
    return { start, end }
  }, [scrollTop, items.length])

  const windowedRows = items.slice(visibleRange.start, visibleRange.end)
 
  return ( 
    <div>
      <div className="hint">
        1) Open React DevTools Profiler AND the Performance panel.
        2) With "Virtualized" OFF, click "Force re-render" — {ITEM_COUNT}{' '}
           DOM rows get created/updated at once. Watch the long commit
           time in the Profiler and the scripting/rendering cost in the
           Performance panel.
        3) Turn "Virtualized" ON — only the visible rows (~15) are ever in
           the DOM, so re-renders and scrolling stay cheap regardless of
           list size.
      </div>
      <button className="action" onClick={() => setVirtualized(v => !v)}>
        Virtualized: {virtualized ? 'ON' : 'OFF'}
      </button>
      <button className="action" onClick={() => { /* forces new array identity */ }}>
        (scroll to see cost — try it with virtualization off)
      </button>

      {!virtualized && (
        <div className="list-box">
          {allRows.map(item => (
            <div key={item.id} className="row">{item.label}</div>
          ))}
        </div>
      )}

      {virtualized && (
        <div
          ref={containerRef}
          className="list-box"
          style={{ height: VIEWPORT_HEIGHT, position: 'relative' }}
          onScroll={e => setScrollTop(e.target.scrollTop)}
        >
          <div style={{ height: items.length * ROW_HEIGHT, position: 'relative' }}>
            {windowedRows.map((item, i) => (
              <div
                key={item.id}
                className="row"
                style={{
                  position: 'absolute',
                  top: (visibleRange.start + i) * ROW_HEIGHT,
                  left: 0,
                  right: 0,
                  height: ROW_HEIGHT,
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

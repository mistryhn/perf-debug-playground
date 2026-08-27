import { useState } from 'react'

// BUG: importing the entire lodash and moment libraries just to use one
// tiny function from each. This is one of the most common real-world
// causes of bundle bloat, and it's exactly what a bundle analyzer
// treemap makes obvious (huge lodash/moment blocks vs your tiny app code).
// import _ from 'lodash'
// import moment from 'moment'

// FIX (commented out): import only what you need.
import shuffle from 'lodash/shuffle'
import format from 'date-fns/format'

export default function BundleBloatDemo() {
  const [result, setResult] = useState(null)

  function runHeavy() {
    const shuffled = shuffle([1, 2, 3, 4, 5]) // _.
    const now = format('YYYY-MM-DD HH:mm:ss') // moment().u
    setResult(`shuffled: [${shuffled.join(', ')}] — time: ${now}`)
  }

  return (
    <div>
      <div className="hint">
        1) Run: npm run build
        2) Open dist/stats.html in your browser — that's the bundle
           analyzer (a treemap of what's actually shipped to users).
        3) Notice how much space "lodash" and "moment" take up compared
           to the actual app code, even though this component only uses
           one function from each.
        4) Try swapping the imports (see the comments in
           BundleBloatDemo.jsx) for lodash/shuffle and date-fns, rebuild,
           and compare the treemap again — it should shrink noticeably.
      </div>
      <button className="action" onClick={runHeavy}>
        Run (uses lodash.shuffle + moment)
      </button>
      {result && <p>{result}</p>}
    </div>
  )
}

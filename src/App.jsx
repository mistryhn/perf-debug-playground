import { useState } from 'react'
import RerenderDemo from './components/RerenderDemo.jsx'
import ExpensiveComputeDemo from './components/ExpensiveComputeDemo.jsx'
import NetworkDemo from './components/NetworkDemo.jsx'
import BigListDemo from './components/BigListDemo.jsx'
import BundleBloatDemo from './components/BundleBloatDemo.jsx'

const TABS = [
  { id: 'rerender', label: '1. Re-renders (Profiler)', Comp: RerenderDemo },
  { id: 'compute', label: '2. Long Tasks (Performance panel)', Comp: ExpensiveComputeDemo },
  { id: 'network', label: '3. Requests (Network tab)', Comp: NetworkDemo },
  { id: 'list', label: '4. Big List (Profiler + Perf)', Comp: BigListDemo },
  { id: 'bundle', label: '5. Bundle size (Analyzer)', Comp: BundleBloatDemo },
]

export default function App() {
  const [active, setActive] = useState('rerender')
  const ActiveComp = TABS.find(t => t.id === active).Comp

  return (
    <div className="app">
      <h1>⚡ Perf Debug Playground</h1>
      <p style={{ color: '#94a3b8', fontSize: 14 }}>
        Each tab has one deliberate performance problem. Open the matching
        DevTools panel before interacting, per the hint inside each tab.
      </p>
      <div className="tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={active === t.id ? 'active' : ''}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="panel">
        <ActiveComp />
      </div>
    </div>
  )
}

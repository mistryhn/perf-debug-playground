# Perf Debug Playground

A tiny Vite + React app built to practice four performance-debugging
techniques. Each tab has one deliberate problem baked in, and a toggle to
"fix" it, so you can compare before/after in each tool.

## Setup

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

Also install the **React Developer Tools** browser extension if you don't
already have it (Chrome Web Store / Firefox Add-ons) — the Profiler tab
only appears once that's installed.

## 1. React DevTools Profiler — tab "Re-renders"

- Open DevTools → the **Profiler** tab (next to Elements/Console).
- Click the record (circle) button.
- Click "Increment" a few times in the app, then stop recording.
- With memoization OFF, every child bar lights up on every click even
  though their props didn't change. Turn memoization ON, record again —
  only the changed component lights up.
- Click on a commit in the timeline to see the flame graph and exact
  render durations per component.

## 2. Browser Performance panel — tab "Long Tasks"

- Open DevTools → **Performance** panel → click Record.
- Click "Re-render (unrelated state)" a couple of times → stop recording.
- Look at the **Main** thread track: with memoization off you'll see a
  wide yellow block (a "long task") for the fibonacci calculation, even
  though the slider (`n`) didn't move. Toggle `useMemo` on and re-record.
- Also try the "Bottom-Up" and "Call Tree" tabs in the recording to see
  exactly which function ate the time.

## 3. Network tab — tab "Requests"

- Open DevTools → **Network** tab (leave it open while clicking).
- "Waterfall load" fires 4 requests sequentially — you'll see a staircase
  pattern, each request starting only after the previous finishes.
- "Parallel load" fires the same 4 requests via `Promise.all` — they
  overlap, and the total "Finish" time at the bottom of the panel drops.
- "Load large images" pulls a handful of large, uncompressed images —
  useful for checking the **Size** and **Time** columns, and for testing
  the throttling dropdown (try "Slow 3G").

## 4. Big List — tab "Big List"

Combines Profiler + Performance panel practice with a virtualization
example:
- With "Virtualized" OFF, 8,000 rows are all rendered into the DOM.
  Scrolling and re-renders are visibly janky; the Profiler shows a long
  commit, the Performance panel shows heavy scripting/rendering time.
- With "Virtualized" ON, only the ~15 rows near the viewport are ever in
  the DOM (a hand-rolled windowing implementation), so both tools show
  near-instant renders regardless of list size.

## 5. Bundle Analyzer — tab "Bundle size"

```bash
npm run build
```

Then open `dist/stats.html` in your browser — that's the analyzer
(a treemap of what's actually shipped). `BundleBloatDemo.jsx`
deliberately imports all of `lodash` and `moment` to use one function
from each; compare the treemap before/after swapping to the smaller
imports suggested in that file's comments (`lodash/shuffle`, `date-fns`).

## Project structure

```
src/
  App.jsx                     tab navigation
  components/
    RerenderDemo.jsx          Profiler demo
    ExpensiveComputeDemo.jsx  Performance panel demo
    NetworkDemo.jsx           Network tab demo
    BigListDemo.jsx           Profiler + Performance (virtualization)
    BundleBloatDemo.jsx       Bundle analyzer demo
vite.config.js                bundle analyzer plugin config
```

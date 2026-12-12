import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NAV_VIEWS, useNavigation } from '../context/NavigationContext'

const ROUTES = [
  ['home', 'about'],
  ['about', 'experience'],
  ['experience', 'stack'],
  ['stack', 'work'],
  ['work', 'contact'],
  ['home', 'experience'],
  ['about', 'stack'],
  ['experience', 'work'],
  ['home', 'contact'],
]

export default function CoastlineMapModal() {
  const reduceMotion = useReducedMotion()
  const { mapOpen, setMapOpen, activeView, visitedViews, navigateTo } = useNavigation()
  const [hoveredId, setHoveredId] = useState(activeView)

  const previewNode = NAV_VIEWS.find((v) => v.id === hoveredId) || NAV_VIEWS[0]

  return (
    <AnimatePresence>
      {mapOpen && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-vice-night/95 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Portfolio Map"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="vice-glass-strong vice-ring relative flex h-full max-h-[44rem] w-full max-w-6xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Map Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-vice-plum/70 px-5 py-4 sm:px-7">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-vice-cyan">
                  INTERACTIVE NAVIGATION // EXPLORED {visitedViews.length} OF {NAV_VIEWS.length}
                </p>
                <h2 className="font-display text-3xl uppercase tracking-wide text-vice-cream sm:text-4xl">
                  Portfolio <span className="vice-sunset-text">Map</span>
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[11px] uppercase tracking-wider text-vice-mist/70 md:inline">
                  Select any landmark to jump directly
                </span>
                <button
                  type="button"
                  onClick={() => setMapOpen(false)}
                  className="rounded-xl border border-white/15 bg-vice-night/70 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-vice-cream transition hover:border-vice-pink hover:text-vice-pink"
                >
                  Close [Esc]
                </button>
              </div>
            </div>

            {/* Interactive Vector Coastline Map + Preview Sidebar */}
            <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
              {/* Map Canvas */}
              <div className="relative min-h-[17rem] overflow-hidden bg-[#0a0417] lg:col-span-8">
                {/* Coordinate Grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(45,245,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,59,154,0.18) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                  }}
                  aria-hidden="true"
                />

                {/* Stylized Miami / Vice Coastline Vector Geography */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {/* Ocean Gradient */}
                  <defs>
                    <linearGradient id="landFill" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1f0b38" />
                      <stop offset="100%" stopColor="#120722" />
                    </linearGradient>
                    <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ff3b9a" />
                      <stop offset="50%" stopColor="#ff7847" />
                      <stop offset="100%" stopColor="#2df5ff" />
                    </linearGradient>
                  </defs>

                  {/* Mainland Peninsula */}
                  <path
                    d="M0 0 H68 C66 16, 74 26, 70 40 C66 52, 74 62, 66 76 C62 84, 54 92, 48 100 H0 Z"
                    fill="url(#landFill)"
                    stroke="rgba(255,59,154,0.35)"
                    strokeWidth="0.4"
                  />
                  {/* Barrier Island Strip (South Beach / Marina) */}
                  <path
                    d="M78 24 C84 24, 88 34, 86 48 C84 62, 82 76, 78 86 C74 88, 70 82, 72 72 C74 60, 77 44, 76 30 Z"
                    fill="url(#landFill)"
                    stroke="rgba(45,245,255,0.4)"
                    strokeWidth="0.4"
                  />

                  {/* Connecting Routes */}
                  {ROUTES.map(([fromId, toId]) => {
                    const from = NAV_VIEWS.find((v) => v.id === fromId)
                    const to = NAV_VIEWS.find((v) => v.id === toId)
                    if (!from || !to) return null
                    const isHighlighted = hoveredId === fromId || hoveredId === toId
                    return (
                      <line
                        key={`${fromId}-${toId}`}
                        x1={from.coords.x}
                        y1={from.coords.y}
                        x2={to.coords.x}
                        y2={to.coords.y}
                        stroke="url(#routeGrad)"
                        strokeWidth={isHighlighted ? '0.65' : '0.3'}
                        strokeDasharray={isHighlighted ? undefined : '1.4 1.2'}
                        opacity={isHighlighted ? 0.95 : 0.38}
                      />
                    )
                  })}
                </svg>

                {/* Interactive Map Pins */}
                {NAV_VIEWS.map((node, idx) => {
                  const isCurrent = activeView === node.id
                  const isHovered = hoveredId === node.id
                  const isVisited = visitedViews.includes(node.id)

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setHoveredId(node.id)}
                      onFocus={() => setHoveredId(node.id)}
                      onClick={() => navigateTo(node.id)}
                      style={{ left: `${node.coords.x}%`, top: `${node.coords.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 text-left focus:outline-none"
                    >
                      <div className="relative flex flex-col items-center">
                        {/* Pulse Ring */}
                        {(isCurrent || isHovered) && (
                          <span className="absolute -inset-2.5 animate-ping rounded-full bg-vice-pink/35" />
                        )}

                        {/* Pin Diamond */}
                        <span
                          className={`relative flex h-9 w-9 items-center justify-center rounded-xl border-2 font-mono text-xs font-bold transition-transform duration-200 group-hover:scale-110 ${
                            isCurrent
                              ? 'border-vice-cyan bg-vice-cyan text-vice-night shadow-glow-cyan'
                              : isHovered
                                ? 'border-vice-pink bg-gradient-to-br from-vice-pink to-vice-orange text-vice-night shadow-glow'
                                : isVisited
                                  ? 'border-vice-cyan/60 bg-vice-plum/95 text-vice-cyan'
                                  : 'border-white/30 bg-vice-night/90 text-vice-cream'
                          }`}
                        >
                          {idx + 1}
                        </span>

                        {/* Pin Label */}
                        <span
                          className={`mt-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md transition ${
                            isCurrent || isHovered
                              ? 'border-vice-pink/60 bg-vice-night/95 text-vice-cream'
                              : 'border-white/15 bg-vice-night/80 text-vice-mist'
                          }`}
                        >
                          {node.label}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Inspector Panel */}
              <div className="flex flex-col justify-between border-t border-white/10 bg-vice-plum/70 p-6 lg:col-span-4 lg:border-l lg:border-t-0">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                    <span className="text-vice-pink">{previewNode.district}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 ${
                        visitedViews.includes(previewNode.id)
                          ? 'border-vice-cyan/40 bg-vice-cyan/10 text-vice-cyan'
                          : 'border-white/15 bg-white/5 text-vice-mist/70'
                      }`}
                    >
                      {visitedViews.includes(previewNode.id) ? 'Visited' : 'Unexplored'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-4xl uppercase tracking-wide text-vice-cream">
                    {previewNode.label}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-vice-gold">
                    {previewNode.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-vice-mist">{previewNode.summary}</p>
                </div>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => navigateTo(previewNode.id)}
                    className="w-full rounded-xl bg-gradient-to-r from-vice-pink via-vice-orange to-vice-gold py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-vice-night shadow-glow-sm transition hover:shadow-glow"
                  >
                    Open {previewNode.label} →
                  </button>
                  <p className="text-center font-mono text-[10px] uppercase tracking-widest text-vice-mist/60">
                    Tip: Press keys 1–6 anytime to jump
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { motion } from 'framer-motion'
import { NAV_VIEWS, useNavigation } from '../context/NavigationContext'

const SHORT_LABELS = {
  home: 'Home',
  about: 'About',
  experience: 'Exp',
  stack: 'Stack',
  work: 'Work',
  contact: 'Contact',
}

export default function NavigationDock() {
  const { activeView, visitedViews, navigateTo } = useNavigation()

  return (
    <nav
      aria-label="Portfolio sections"
      className="relative z-40 shrink-0 border-t border-vice-pink/20 bg-vice-night/85 px-2 py-2 backdrop-blur-2xl sm:px-4 sm:py-2.5"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-6 gap-1 sm:flex sm:items-center sm:justify-center sm:gap-2">
        {NAV_VIEWS.map((item, idx) => {
          const isActive = activeView === item.id
          const isVisited = visitedViews.includes(item.id)

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className={`group relative flex min-w-0 items-center justify-center rounded-xl px-1 py-2 font-mono text-[10px] font-semibold uppercase tracking-wide transition-colors sm:px-4 sm:text-[11px] sm:tracking-wider ${
                isActive ? 'text-vice-night' : 'text-vice-mist hover:text-vice-cyan'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-bg"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-vice-pink via-vice-orange to-vice-gold shadow-glow-sm"
                />
              )}

              <span className="relative z-10 flex items-center gap-1 truncate sm:gap-1.5">
                <span
                  className={`hidden text-[9px] sm:inline ${
                    isActive ? 'text-vice-night/75' : 'text-vice-pink/80'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="sm:hidden">{SHORT_LABELS[item.id]}</span>
                <span className="hidden sm:inline">{item.label}</span>
                {!isActive && (
                  <span
                    className={`hidden h-1.5 w-1.5 shrink-0 rounded-full transition sm:inline-block ${
                      isVisited ? 'bg-vice-cyan shadow-[0_0_6px_#2df5ff]' : 'bg-white/20'
                    }`}
                    title={isVisited ? 'Visited' : 'Not yet explored'}
                  />
                )}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

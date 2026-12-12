import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NAV_VIEWS, useNavigation } from '../context/NavigationContext'
import { experience, profile, projects } from '../data/resume'

export default function QuickJumpPalette() {
  const reduceMotion = useReducedMotion()
  const {
    quickJumpOpen,
    setQuickJumpOpen,
    navigateTo,
    setMapOpen,
    toggleAmbient,
    ambientOn,
  } = useNavigation()
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  const items = useMemo(() => {
    const viewItems = NAV_VIEWS.map((v, idx) => ({
      id: `view-${v.id}`,
      group: 'Sections',
      title: v.label,
      subtitle: v.tagline,
      shortcut: `${idx + 1}`,
      action: () => navigateTo(v.id),
    }))

    const projectItems = projects.map((p) => ({
      id: `proj-${p.title}`,
      group: 'Projects',
      title: p.title,
      subtitle: `${p.subtitle} · ${p.domain}`,
      action: () => navigateTo('work', { projectTitle: p.title }),
    }))

    const expItems = experience.map((e) => ({
      id: `exp-${e.company}`,
      group: 'Experience',
      title: e.company,
      subtitle: `${e.role} (${e.period})`,
      action: () => navigateTo('experience', { company: e.company }),
    }))

    const actionItems = [
      {
        id: 'act-map',
        group: 'Actions',
        title: 'Open Interactive Map',
        subtitle: 'Explore portfolio visually via landmarks',
        shortcut: 'M',
        action: () => {
          setQuickJumpOpen(false)
          setMapOpen(true)
        },
      },
      {
        id: 'act-cv',
        group: 'Actions',
        title: 'Download Resume (CV)',
        subtitle: 'Save resume.pdf locally',
        action: () => {
          const a = document.createElement('a')
          a.href = profile.cvPath
          a.download = ''
          a.click()
          setQuickJumpOpen(false)
        },
      },
      {
        id: 'act-copy',
        group: 'Actions',
        title: copied ? 'Email Copied ✓' : 'Copy Email Address',
        subtitle: profile.email,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          } catch {
            // ignore
          }
        },
      },
      {
        id: 'act-audio',
        group: 'Actions',
        title: ambientOn ? 'Mute Ambient Synth' : 'Play Ambient Synth',
        subtitle: 'Toggle background synthwave audio',
        action: () => toggleAmbient(),
      },
    ]

    return [...viewItems, ...projectItems, ...expItems, ...actionItems]
  }, [navigateTo, setQuickJumpOpen, setMapOpen, toggleAmbient, ambientOn, copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.subtitle.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q),
    )
  }, [items, query])

  return (
    <AnimatePresence>
      {quickJumpOpen && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-vice-night/85 px-4 pt-20 backdrop-blur-xl sm:pt-28"
          onClick={() => setQuickJumpOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick Jump Palette"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="vice-glass-strong vice-ring-cyan w-full max-w-2xl overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <svg className="h-4 w-4 text-vice-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, role, or action..."
                className="w-full bg-transparent text-sm text-vice-cream placeholder:text-vice-mist/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuickJumpOpen(false)}
                className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] text-vice-mist hover:text-vice-pink"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[22rem] overflow-y-auto p-2 [scrollbar-width:thin]">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs uppercase tracking-widest text-vice-mist/60">
                  No matching destinations
                </p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.action}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-vice-pink/15"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-vice-cyan">
                              {item.group}
                            </span>
                            <span className="truncate text-sm font-semibold text-vice-cream">{item.title}</span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-vice-mist/75">{item.subtitle}</p>
                        </div>
                        {item.shortcut && (
                          <kbd className="shrink-0 rounded border border-white/15 bg-vice-night/80 px-2 py-0.5 font-mono text-[10px] text-vice-mist">
                            {item.shortcut}
                          </kbd>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { projects, profile } from '../data/resume'
import { useNavigation } from '../context/NavigationContext'
import PalmSilhouette from '../components/PalmSilhouette'

const ACCENT_MAP = {
  pink: {
    grad: 'from-[#28093d] via-[#5e1257] to-[#ff3b9a]/40',
    orb: 'bg-[radial-gradient(circle,rgba(255,59,154,0.38),transparent_70%)]',
    badge: 'border-vice-pink/50 bg-vice-pink/15 text-vice-pink',
  },
  cyan: {
    grad: 'from-[#07162e] via-[#0e2d4f] to-[#2df5ff]/30',
    orb: 'bg-[radial-gradient(circle,rgba(45,245,255,0.32),transparent_70%)]',
    badge: 'border-vice-cyan/50 bg-vice-cyan/15 text-vice-cyan',
  },
  orange: {
    grad: 'from-[#290b28] via-[#6b1e39] to-[#ff7847]/35',
    orb: 'bg-[radial-gradient(circle,rgba(255,120,71,0.38),transparent_70%)]',
    badge: 'border-vice-orange/50 bg-vice-orange/15 text-vice-gold',
  },
  gold: {
    grad: 'from-[#1a0b33] via-[#4a1848] to-[#ffbe55]/30',
    orb: 'bg-[radial-gradient(circle,rgba(255,190,85,0.32),transparent_70%)]',
    badge: 'border-vice-gold/50 bg-vice-gold/15 text-vice-gold',
  },
}

const RELATED_COMPANY = {
  'Paradise Yatra': 'Paradise Yatra',
  'InsureTech Skills': 'InsureTech Skills',
  "My Child's Planner": 'International Client (UK)',
  TripBazaar: 'Delonix Travels',
}

const FILTER_TAGS = ['All', 'Next.js', 'React.js', 'Node.js', 'Docker', 'Flutter', 'AWS']

function ProjectVisualPreview({ project, index, total, compact = false }) {
  const theme = ACCENT_MAP[project.accent] || ACCENT_MAP.pink
  const num = String(index + 1).padStart(2, '0')

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br ${theme.grad} ${
        compact ? 'h-[175px] p-4' : 'h-full min-h-[340px] p-6 lg:p-7'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />

      <div
        className={`pointer-events-none absolute -right-14 -top-14 h-64 w-64 rounded-full ${theme.orb}`}
        aria-hidden="true"
      />

      <PalmSilhouette
        flip
        className={`pointer-events-none absolute -bottom-10 -right-8 text-vice-night/55 ${
          compact ? 'w-28' : 'w-48'
        }`}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-vice-night/75 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-vice-pink" />
          <span className="h-2.5 w-2.5 rounded-full bg-vice-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-vice-cyan" />
        </div>
        <span className="truncate font-mono text-[11px] font-medium tracking-wider text-vice-cream/90">
          {project.domain}
        </span>
        <span className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest ${theme.badge}`}>
          #{num}
        </span>
      </div>

      <div className="relative z-10 my-auto py-3">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-vice-cyan">
          {project.sector}
        </p>
        <h3
          className={`mt-1 font-display uppercase leading-[0.95] tracking-wide text-vice-cream drop-shadow-[0_4px_20px_rgba(8,4,16,0.9)] ${
            compact ? 'text-3xl' : 'text-4xl lg:text-5xl'
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-1.5 font-script text-vice-gold drop-shadow-[0_0_12px_rgba(255,190,85,0.6)] ${
            compact ? 'text-sm' : 'text-lg'
          }`}
        >
          {project.subtitle}
        </p>
      </div>

      {!compact && (
        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] uppercase tracking-widest text-vice-mist/85">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-vice-cyan shadow-[0_0_8px_#2df5ff]" />
            PRODUCTION PROJECT
          </span>
          <span>
            {index + 1} / {total} PROJECTS
          </span>
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  const reduceMotion = useReducedMotion()
  const { selectedProjectTitle, setSelectedProjectTitle, navigateTo } = useNavigation()
  const [selectedTag, setSelectedTag] = useState('All')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const filteredProjects = useMemo(() => {
    if (selectedTag === 'All') return projects
    return projects.filter((p) => p.tags.includes(selectedTag))
  }, [selectedTag])

  useEffect(() => {
    if (!selectedProjectTitle) return
    setSelectedTag('All')
    const idx = projects.findIndex((p) => p.title.toLowerCase() === selectedProjectTitle.toLowerCase())
    if (idx >= 0) setCurrentIndex(idx)
    setSelectedProjectTitle(null)
  }, [selectedProjectTitle, setSelectedProjectTitle])

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredProjects.length - 1))
  const activeProject = filteredProjects[safeIndex] || projects[0]
  const relatedCompany = RELATED_COMPANY[activeProject.title]

  const handleTagChange = (tag) => {
    setSelectedTag(tag)
    setCurrentIndex(0)
  }

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length)
  }

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '10%' : '-10%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? '-10%' : '10%',
      opacity: 0,
    }),
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-8">
      {/* Header + Tech Filter */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-vice-pink">PORTFOLIO</p>
          <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-vice-cream sm:text-5xl">
            Featured <span className="vice-sunset-text">Projects</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_TAGS.map((tag) => {
            const active = selectedTag === tag
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagChange(tag)}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
                  active
                    ? 'border-vice-pink bg-gradient-to-r from-vice-pink to-vice-orange text-vice-night shadow-glow-sm'
                    : 'border-white/15 bg-vice-plum/60 text-vice-mist hover:border-vice-cyan/50 hover:text-vice-cyan'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Interactive Project Stage */}
      <div className="mt-6">
        <div className="vice-glass-strong vice-ring relative overflow-hidden rounded-3xl">
          <div className="h-[3px] w-full bg-gradient-to-r from-vice-pink via-vice-orange to-vice-cyan" />

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.article
              key={activeProject.title}
              custom={direction}
              variants={reduceMotion ? undefined : slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid min-w-0 will-change-transform lg:grid-cols-12"
            >
              <div className="min-w-0 lg:col-span-5">
                <ProjectVisualPreview
                  project={activeProject}
                  index={safeIndex}
                  total={filteredProjects.length}
                />
              </div>

              <div className="flex min-w-0 flex-col justify-between bg-vice-plum/75 p-5 sm:p-7 lg:col-span-7">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-vice-gold">
                    PROJECT OVERVIEW · {activeProject.domain}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl uppercase tracking-wide text-vice-cream sm:text-4xl">
                    {activeProject.title} — {activeProject.subtitle}
                  </h3>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-vice-mist/95">
                    {activeProject.highlights.map((item) => (
                      <li key={item.slice(0, 36)} className="flex items-start gap-2.5">
                        <span className="mt-0.5 font-mono text-xs font-bold text-vice-cyan" aria-hidden="true">
                          ▸
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagChange(FILTER_TAGS.includes(tag) ? tag : 'All')}
                        className="rounded-md border border-white/15 bg-vice-night/80 px-2.5 py-1 font-mono text-[11px] font-medium text-vice-cyan transition hover:border-vice-pink/60"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {activeProject.url ? (
                      <a
                        href={activeProject.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-vice-pink to-vice-orange px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-vice-night shadow-glow-sm transition hover:-translate-y-0.5"
                      >
                        Visit {activeProject.domain} ↗
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-vice-cyan/40 bg-vice-cyan/10 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-vice-cyan">
                        Android, iOS &amp; Web Build
                      </span>
                    )}

                    {relatedCompany && (
                      <button
                        type="button"
                        onClick={() => navigateTo('experience', { company: relatedCompany })}
                        className="rounded-xl border border-white/15 bg-vice-night/60 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-vice-mist transition hover:border-vice-cyan/60 hover:text-vice-cyan"
                      >
                        Role: {relatedCompany} →
                      </button>
                    )}
                  </div>

                  {filteredProjects.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous project"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-vice-night/80 text-sm text-vice-cream transition hover:border-vice-cyan hover:text-vice-cyan"
                      >
                        &#10094;
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next project"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-vice-night/80 text-sm text-vice-cream transition hover:border-vice-pink hover:text-vice-pink"
                      >
                        &#10095;
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Selector Strip */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {filteredProjects.map((project, index) => {
            const selected = index === safeIndex
            return (
              <button
                key={project.title}
                type="button"
                onClick={() => {
                  setDirection(index > safeIndex ? 1 : -1)
                  setCurrentIndex(index)
                }}
                className={`rounded-xl border p-3 text-left transition-all ${
                  selected
                    ? 'border-vice-pink bg-vice-plum/95 shadow-glow-sm ring-1 ring-vice-pink/50'
                    : 'border-white/10 bg-vice-plum/55 opacity-75 hover:border-vice-cyan/50 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                  <span className={selected ? 'text-vice-pink' : 'text-vice-cyan'}>
                    0{index + 1}
                  </span>
                  <span className="truncate text-vice-mist/60">{project.domain}</span>
                </div>
                <p className="mt-1 truncate font-display text-lg tracking-wide text-vice-cream">{project.title}</p>
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex justify-end">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs font-semibold uppercase tracking-widest text-vice-cyan transition hover:text-vice-pink"
          >
            View All Repositories on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  )
}

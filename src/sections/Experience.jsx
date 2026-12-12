import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { experience } from '../data/resume'
import { useNavigation } from '../context/NavigationContext'

const RELATED_PROJECT_MAP = {
  'International Client (UK)': "My Child's Planner",
  'InsureTech Skills': 'InsureTech Skills',
  'Paradise Yatra': 'Paradise Yatra',
  'Delonix Travels': 'TripBazaar',
}

export default function Experience() {
  const reduceMotion = useReducedMotion()
  const { selectedExperienceCompany, setSelectedExperienceCompany, navigateTo } = useNavigation()
  const [selectedIdx, setSelectedIdx] = useState(0)

  useEffect(() => {
    if (!selectedExperienceCompany) return
    const idx = experience.findIndex(
      (e) => e.company.toLowerCase() === selectedExperienceCompany.toLowerCase(),
    )
    if (idx >= 0) setSelectedIdx(idx)
    setSelectedExperienceCompany(null)
  }, [selectedExperienceCompany, setSelectedExperienceCompany])

  const activeJob = experience[selectedIdx] || experience[0]
  const isCurrent = activeJob.period.toLowerCase().includes('present')
  const relatedProject = RELATED_PROJECT_MAP[activeJob.company]

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-vice-pink">
            CAREER TIMELINE
          </p>
          <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-vice-cream sm:text-5xl">
            Professional <span className="vice-sunset-text">Journey</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-vice-mist/70">
          Select any organization to inspect role &amp; deliverables
        </p>
      </div>

      {/* Master-Detail Explorer */}
      <div className="mt-7 grid min-w-0 gap-6 lg:grid-cols-12">
        {/* Left: Selectable Career Nodes */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-4">
          {experience.map((job, idx) => {
            const active = idx === selectedIdx
            const current = job.period.toLowerCase().includes('present')

            return (
              <button
                key={`${job.company}-${job.period}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                  active
                    ? 'border-vice-pink bg-vice-plum/95 shadow-glow-sm ring-1 ring-vice-pink/50'
                    : 'border-white/12 bg-vice-plum/55 hover:border-vice-cyan/50 hover:bg-vice-plum/80'
                }`}
              >
                {active && (
                  <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-vice-cyan via-vice-pink to-vice-orange" />
                )}
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
                  <span className={active ? 'text-vice-pink' : 'text-vice-cyan'}>{job.period}</span>
                  {current && (
                    <span className="rounded-full border border-vice-cyan/40 bg-vice-cyan/15 px-2 py-0.5 text-[9px] text-vice-cyan">
                      CURRENT
                    </span>
                  )}
                </div>
                <p className="mt-2 font-display text-2xl tracking-wide text-vice-cream">{job.company}</p>
                <p className="mt-0.5 text-xs text-vice-mist/85">{job.role}</p>
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => navigateTo('stack')}
            className="mt-1 rounded-2xl border border-white/10 bg-vice-night/70 px-4 py-3 text-left font-mono text-[11px] uppercase tracking-wider text-vice-mist transition hover:border-vice-cyan/50 hover:text-vice-cyan"
          >
            Explore Full Tech Stack →
          </button>
        </div>

        {/* Right: Role Detail Panel */}
        <div className="vice-glass-strong vice-ring-cyan relative min-w-0 overflow-hidden rounded-3xl p-5 sm:p-8 lg:col-span-8">
          <div
            className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${
              isCurrent ? 'from-vice-cyan via-vice-pink to-vice-orange' : 'from-vice-pink via-vice-orange to-vice-gold'
            }`}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeJob.company}-${activeJob.period}`}
              initial={reduceMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-vice-pink">
                    {activeJob.period}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-vice-mist/75">
                    {activeJob.location}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-4xl tracking-wide text-vice-cream sm:text-5xl">
                  {activeJob.role}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="font-script text-xl text-vice-gold">{activeJob.company}</span>
                  {activeJob.link && (
                    <a
                      href={activeJob.link}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-vice-cyan/40 bg-vice-cyan/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-vice-cyan transition hover:bg-vice-cyan hover:text-vice-night"
                    >
                      Visit Website ↗
                    </a>
                  )}
                </div>

                <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm leading-relaxed text-vice-mist/95 sm:text-base">
                  {activeJob.highlights.map((h) => (
                    <li key={h.slice(0, 48)} className="flex items-start gap-3">
                      <span className="mt-1 font-mono text-xs font-bold text-vice-cyan" aria-hidden="true">
                        ▸
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cross-Navigation Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {relatedProject ? (
                  <button
                    type="button"
                    onClick={() => navigateTo('work', { projectTitle: relatedProject })}
                    className="rounded-xl bg-gradient-to-r from-vice-pink to-vice-orange px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-vice-night shadow-glow-sm transition hover:-translate-y-0.5"
                  >
                    Inspect Project: {relatedProject} →
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="rounded-xl border border-white/15 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-vice-cream transition hover:border-vice-cyan/60 hover:text-vice-cyan"
                >
                  Discuss a Role
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

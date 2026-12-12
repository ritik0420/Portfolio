import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile, stats, aboutIntro, expertiseAreas, education } from '../data/resume'
import { useNavigation } from '../context/NavigationContext'

const CORE_PROFICIENCY = [
  { label: 'Frontend (React / Next.js)', pct: 95, color: 'from-vice-pink to-vice-orange' },
  { label: 'Backend & REST APIs', pct: 92, color: 'from-vice-cyan to-vice-teal' },
  { label: 'Mobile (Flutter Apps)', pct: 86, color: 'from-vice-pink to-vice-cyan' },
  { label: 'Cloud & DevOps (AWS / Docker)', pct: 90, color: 'from-vice-orange to-vice-gold' },
]

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'expertise', label: 'Expertise Areas' },
  { id: 'education', label: 'Education' },
]

export default function About() {
  const reduceMotion = useReducedMotion()
  const { navigateTo } = useNavigation()
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-vice-cyan">ABOUT ME</p>
          <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-vice-cream sm:text-5xl">
            {profile.aboutTitle[0]} <span className="vice-sunset-text">{profile.aboutTitle[1]}</span>
          </h2>
        </div>

        {/* Sub-view Switcher */}
        <div className="flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-vice-plum/75 p-1 backdrop-blur-md">
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                  active
                    ? 'bg-gradient-to-r from-vice-pink to-vice-orange text-vice-night shadow-glow-sm'
                    : 'text-vice-mist hover:text-vice-cyan'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-12">
        {/* Left: Portrait & Proficiency Card */}
        <div className="vice-glass-strong vice-ring flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-4">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
            <span className="text-vice-pink">{profile.title}</span>
            <span className="rounded-full border border-vice-cyan/40 bg-vice-cyan/10 px-2.5 py-0.5 text-vice-cyan">
              AVAILABLE
            </span>
          </div>

          <div className="relative mx-auto my-5 w-44 sm:w-48">
            <div
              className="pointer-events-none absolute -inset-5 rounded-3xl bg-[radial-gradient(circle,rgba(255,59,154,0.32),rgba(45,245,255,0.16)_52%,transparent_75%)]"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border-2 border-vice-pink/40 bg-vice-indigo p-1 shadow-glow">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-vice-violet/70 to-vice-night">
                <img
                  src="/profile-about.png"
                  alt={`${profile.name} portrait`}
                  width={352}
                  height={352}
                  className="aspect-square w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vice-night/80 via-transparent to-vice-pink/15" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                  <span
                    className="font-script text-base text-vice-cyan"
                    style={{ textShadow: '0 0 10px rgba(45, 245, 255, 0.75)' }}
                  >
                    {profile.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-white/10 pt-4">
            {CORE_PROFICIENCY.map((stat, i) => (
              <div key={stat.label}>
                <div className="mb-1 flex justify-between font-mono text-[10px] uppercase tracking-wider">
                  <span className="text-vice-cream/90">{stat.label}</span>
                  <span className="text-vice-cyan">{stat.pct}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={reduceMotion ? { width: `${stat.pct}%` } : { width: 0 }}
                    animate={{ width: `${stat.pct}%` }}
                    transition={{ duration: 0.7, delay: i * 0.06, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${stat.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dynamic Tabbed Workspace */}
        <div className="vice-glass-strong vice-ring-cyan flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-8 lg:col-span-8">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-vice-pink">
                    INTRODUCTION · {profile.location.toUpperCase()}
                  </p>
                  <h3 className="mt-2 font-display text-4xl tracking-wide text-vice-cream sm:text-5xl">
                    {aboutIntro.greeting}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-vice-mist sm:text-base">{aboutIntro.summary}</p>

                  <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {stats.map((s) => (
                      <div
                        key={s.label}
                        className="rounded-2xl border border-white/10 bg-vice-night/70 p-4 transition hover:border-vice-pink/40"
                      >
                        <p className="font-display text-4xl tracking-wider vice-neon-text">{s.value}</p>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-vice-mist/75">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => navigateTo('contact')}
                    className="rounded-xl bg-gradient-to-r from-vice-pink to-vice-orange px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-vice-night shadow-glow-sm transition hover:-translate-y-0.5"
                  >
                    Contact Me
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('experience')}
                    className="rounded-xl border border-vice-cyan/40 bg-vice-cyan/10 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-vice-cyan transition hover:bg-vice-cyan/20"
                  >
                    Explore Experience →
                  </button>
                  <a
                    href={profile.cvPath}
                    download
                    className="rounded-xl border border-white/15 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-vice-cream transition hover:border-vice-gold/50 hover:text-vice-gold"
                  >
                    Download CV
                  </a>
                </div>
              </motion.div>
            )}

            {activeTab === 'expertise' && (
              <motion.div
                key="expertise"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {expertiseAreas.map((area, idx) => (
                  <div
                    key={area.title}
                    className="flex flex-col justify-between rounded-2xl border border-white/12 bg-vice-night/70 p-4 transition hover:border-vice-pink/45"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-vice-cyan">
                        0{idx + 1} // EXPERTISE
                      </span>
                      <h4 className="mt-1 font-display text-2xl tracking-wide text-vice-cream">{area.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-vice-mist/90">{area.description}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/10 bg-vice-plum/70 px-2 py-0.5 font-mono text-[10px] text-vice-cream/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'education' && (
              <motion.div
                key="education"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-vice-gold">
                    ACADEMIC BACKGROUND
                  </p>
                  <h3 className="mt-2 font-display text-3xl tracking-wide text-vice-cream sm:text-4xl">
                    Education &amp; Credentials
                  </h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {education.map((edu) => (
                      <div
                        key={edu.degree}
                        className="rounded-2xl border border-white/12 bg-vice-night/75 p-5 transition hover:border-vice-gold/45"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-wider text-vice-cyan">{edu.period}</p>
                        <h4 className="mt-2 text-base font-bold text-vice-cream">{edu.degree}</h4>
                        <p className="mt-1 text-sm text-vice-mist/85">{edu.school}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-vice-mist/75">
                    Ready to see these skills in production?
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo('work')}
                    className="rounded-xl border border-vice-pink/50 bg-vice-pink/15 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-vice-cream transition hover:bg-vice-pink hover:text-vice-night"
                  >
                    Inspect Featured Projects →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

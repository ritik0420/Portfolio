import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { experience, projects, techStack } from '../data/resume'
import { useNavigation } from '../context/NavigationContext'

const CATEGORY_MAP = {
  React: 'Frontend',
  'Next.js': 'Frontend',
  JavaScript: 'Frontend',
  'Tailwind CSS': 'Frontend',
  'Framer Motion': 'Frontend',
  'Node.js': 'Backend',
  Express: 'Backend',
  MongoDB: 'Backend',
  'REST APIs': 'Backend',
  Docker: 'DevOps',
  Git: 'DevOps',
  'VPS / Traefik': 'DevOps',
}

const MATCH_TERMS = {
  React: ['react', 'react.js'],
  'Next.js': ['next.js', 'nextjs'],
  JavaScript: ['react', 'node', 'next'],
  'Node.js': ['node.js', 'nodejs'],
  Express: ['express', 'express.js'],
  MongoDB: ['mongodb'],
  'Tailwind CSS': ['react', 'next.js'],
  Docker: ['docker'],
  Git: ['react', 'node.js'],
  'Framer Motion': ['react'],
  'REST APIs': ['api', 'apis', 'express', 'node.js'],
  'VPS / Traefik': ['server', 'vps', 'traefik', 'aws', 'deployment'],
}

const CATEGORIES = ['All', 'Frontend', 'Backend', 'DevOps']

function iconUrl(slug, colorHex) {
  return `https://cdn.simpleicons.org/${slug}/${colorHex}`
}

function TechIcon({ item, isCyan, sizeClass = 'h-6 w-6' }) {
  const [imgErr, setImgErr] = useState(false)
  const hex = isCyan ? '2df5ff' : 'ff3b9a'

  if (imgErr) {
    return (
      <span
        className={`flex ${sizeClass} items-center justify-center rounded-full font-mono text-[10px] font-bold ${
          isCyan ? 'bg-vice-cyan/20 text-vice-cyan' : 'bg-vice-pink/20 text-vice-pink'
        }`}
      >
        {item.name.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  return (
    <img
      src={iconUrl(item.icon, hex)}
      alt=""
      width={24}
      height={24}
      className={`${sizeClass} shrink-0 opacity-95`}
      loading="lazy"
      onError={() => setImgErr(true)}
    />
  )
}

export default function TechStack() {
  const reduceMotion = useReducedMotion()
  const { selectedTechName, setSelectedTechName, navigateTo } = useNavigation()
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems =
    activeCategory === 'All'
      ? techStack
      : techStack.filter((item) => (CATEGORY_MAP[item.name] || 'DevOps') === activeCategory)

  const activeTech = techStack.find((t) => t.name === selectedTechName) || filteredItems[0] || techStack[0]

  const relatedProjects = useMemo(() => {
    const terms = MATCH_TERMS[activeTech.name] || [activeTech.name.toLowerCase()]
    return projects.filter((p) => {
      const hay = `${p.tags.join(' ')} ${p.highlights.join(' ')} ${p.description}`.toLowerCase()
      return terms.some((t) => hay.includes(t))
    })
  }, [activeTech])

  const relatedExperience = useMemo(() => {
    const terms = MATCH_TERMS[activeTech.name] || [activeTech.name.toLowerCase()]
    return experience.filter((e) => {
      const hay = `${e.role} ${e.highlights.join(' ')}`.toLowerCase()
      return terms.some((t) => hay.includes(t))
    })
  }, [activeTech])

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-vice-cyan">
            SKILLS &amp; TOOLS
          </p>
          <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-vice-cream sm:text-5xl">
            The <span className="vice-sunset-text">Tech Stack</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-vice-plum/75 p-1 backdrop-blur-md">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                  active
                    ? 'bg-gradient-to-r from-vice-pink to-vice-orange text-vice-night shadow-glow-sm'
                    : 'text-vice-mist hover:text-vice-cyan'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* Interactive Matrix + Cross-Linked Inspector */}
      <div className="mt-7 grid min-w-0 gap-6 lg:grid-cols-12">
        {/* Left: Selectable Tech Grid */}
        <motion.div
          layout={!reduceMotion}
          className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:col-span-7"
        >
          {filteredItems.map((item, idx) => {
            const cat = CATEGORY_MAP[item.name] || 'Core'
            const isCyan = idx % 2 === 1
            const isSelected = activeTech.name === item.name

            return (
              <motion.button
                type="button"
                layout={!reduceMotion}
                key={item.name}
                onClick={() => setSelectedTechName(item.name)}
                className={`group flex flex-col items-center justify-center rounded-2xl border p-4 text-center backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-vice-pink bg-vice-plum/95 shadow-glow-sm ring-1 ring-vice-pink/60'
                    : isCyan
                      ? 'border-white/10 bg-vice-plum/60 hover:border-vice-cyan/60'
                      : 'border-white/10 bg-vice-plum/60 hover:border-vice-pink/60'
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-vice-night/80">
                  <TechIcon item={item} isCyan={isCyan} />
                </div>
                <p className="mt-2.5 text-sm font-bold text-vice-cream">{item.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-vice-mist/60">{cat}</p>
              </motion.button>
            )
          })}
        </motion.div>

        {/* Right: Technology Cross-Link Inspector */}
        <div className="vice-glass-strong vice-ring-cyan flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-vice-pink">
                {CATEGORY_MAP[activeTech.name] || 'Core'} // SELECTED TOOL
              </span>
              <span className="rounded-full border border-vice-cyan/35 bg-vice-cyan/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-vice-cyan">
                Production
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-vice-pink/35 bg-vice-night/85 shadow-glow-sm">
                <TechIcon item={activeTech} isCyan={false} sizeClass="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-display text-4xl tracking-wide text-vice-cream">{activeTech.name}</h3>
                <p className="font-mono text-xs text-vice-mist/75">
                  Click any linked project or role below to jump directly
                </p>
              </div>
            </div>

            {/* Linked Projects */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-vice-gold">
                Used in Projects ({relatedProjects.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {relatedProjects.length > 0 ? (
                  relatedProjects.map((proj) => (
                    <button
                      key={proj.title}
                      type="button"
                      onClick={() => navigateTo('work', { projectTitle: proj.title })}
                      className="rounded-xl border border-vice-pink/40 bg-vice-pink/15 px-3 py-1.5 font-mono text-xs font-semibold text-vice-cream transition hover:bg-vice-pink hover:text-vice-night"
                    >
                      {proj.title} →
                    </button>
                  ))
                ) : (
                  <span className="text-xs text-vice-mist/70">Applied across full-stack portfolio builds.</span>
                )}
              </div>
            </div>

            {/* Linked Experience */}
            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-vice-cyan">
                Applied in Experience ({relatedExperience.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {relatedExperience.length > 0 ? (
                  relatedExperience.map((job) => (
                    <button
                      key={job.company}
                      type="button"
                      onClick={() => navigateTo('experience', { company: job.company })}
                      className="rounded-xl border border-vice-cyan/40 bg-vice-cyan/10 px-3 py-1.5 font-mono text-xs font-semibold text-vice-cyan transition hover:bg-vice-cyan hover:text-vice-night"
                    >
                      {job.company} →
                    </button>
                  ))
                ) : (
                  <span className="text-xs text-vice-mist/70">Used across production engineering workflows.</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => navigateTo('work')}
              className="w-full rounded-xl bg-gradient-to-r from-vice-pink to-vice-orange py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-vice-night shadow-glow-sm transition hover:-translate-y-0.5"
            >
              Browse All Projects →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

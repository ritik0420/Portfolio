import { motion } from 'framer-motion'
import { profile, stats, projects, experience, techStack } from '../data/resume'
import { useNavigation } from '../context/NavigationContext'
import CodeCard from '../components/CodeCard'

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-vice-plum/65 text-vice-mist backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-vice-cyan/60 hover:bg-vice-cyan/10 hover:text-vice-cyan hover:shadow-glow-cyan"
    >
      {children}
    </a>
  )
}

export default function Hero() {
  const { navigateTo, setMapOpen } = useNavigation()

  const portals = [
    {
      id: 'about',
      kicker: '01 // PROFILE',
      title: 'About & Skills',
      meta: `${stats[0].value} ${stats[0].label} · Education`,
      accent: 'hover:border-vice-pink/60 hover:shadow-glow-sm',
      kickerColor: 'text-vice-pink',
    },
    {
      id: 'experience',
      kicker: '02 // CAREER',
      title: 'Experience',
      meta: `${experience.length} Roles · Full Stack & MERN`,
      accent: 'hover:border-vice-cyan/60 hover:shadow-glow-cyan',
      kickerColor: 'text-vice-cyan',
    },
    {
      id: 'stack',
      kicker: '03 // TECHNOLOGIES',
      title: 'Tech Stack',
      meta: `${techStack.length} Core Tools · Cross-Linked`,
      accent: 'hover:border-vice-orange/60 hover:shadow-glow-sunset',
      kickerColor: 'text-vice-gold',
    },
    {
      id: 'work',
      kicker: '04 // PORTFOLIO',
      title: 'Projects',
      meta: `${projects.length} Featured Production Builds`,
      accent: 'hover:border-vice-pink/60 hover:shadow-glow-sm',
      kickerColor: 'text-vice-pink',
    },
  ]

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-5 sm:px-6 lg:px-8">
      <div className="grid min-w-0 gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left: Poster Typography & Non-Linear Entry Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-vice-pink/35 bg-vice-plum/80 px-3.5 py-1.5 backdrop-blur-md shadow-glow-sm">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-vice-cyan shadow-[0_0_8px_#2df5ff]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-vice-cream sm:text-[11px]">
              {profile.heroTag}
            </span>
          </div>

          <h1 className="font-display text-[3.1rem] uppercase leading-[0.9] tracking-[0.03em] text-vice-cream sm:text-[4.6rem] xl:text-[5.5rem]">
            <span className="flex flex-wrap items-baseline gap-x-3">
              <span className="drop-shadow-[0_6px_28px_rgba(8,4,16,0.9)]">RITIK</span>
              <span
                className="font-script text-xl normal-case tracking-normal text-vice-cyan drop-shadow-[0_0_16px_rgba(45,245,255,0.85)] sm:text-2xl lg:text-3xl"
                aria-hidden="true"
              >
                Full Stack
              </span>
            </span>
            <span className="block vice-sunset-text drop-shadow-[0_0_32px_rgba(255,59,154,0.4)]">
              KAINTURA
            </span>
          </h1>

          <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-vice-gold sm:text-xs sm:tracking-[0.26em]">
            {profile.heroHeadline[0]} {profile.heroHeadline[1]}
          </p>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-vice-mist sm:text-base">{profile.heroSub}</p>

          {/* Socials & Location */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <SocialLink href={profile.social.linkedin} label="LinkedIn">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.063 2.063 0 1.139-.925 2.065-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </SocialLink>
            <SocialLink href={profile.social.github} label="GitHub">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </SocialLink>
            <SocialLink href={`mailto:${profile.email}`} label="Email">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </SocialLink>
            <span className="font-mono text-[10px] uppercase tracking-widest text-vice-mist/65 sm:ml-1 sm:text-[11px]">
              {profile.location}
            </span>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <button
              type="button"
              onClick={() => setMapOpen(true)}
              className="rounded-xl bg-gradient-to-r from-vice-pink via-vice-orange to-vice-gold px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-vice-night shadow-glow transition hover:-translate-y-0.5 hover:shadow-[0_0_45px_rgba(255,59,154,0.65)] sm:px-6 sm:text-xs sm:tracking-[0.18em]"
            >
              Explore Map
            </button>
            <button
              type="button"
              onClick={() => navigateTo('work')}
              className="rounded-xl border border-vice-cyan/45 bg-vice-cyan/10 px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-vice-cyan backdrop-blur-md transition hover:-translate-y-0.5 hover:border-vice-cyan hover:bg-vice-cyan/20 hover:shadow-glow-cyan sm:px-6 sm:text-xs sm:tracking-[0.18em]"
            >
              Projects →
            </button>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="rounded-xl border border-white/20 bg-vice-plum/60 px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-vice-cream backdrop-blur-md transition hover:-translate-y-0.5 hover:border-vice-pink/60 sm:px-6 sm:text-xs sm:tracking-[0.18em]"
            >
              Hire Me
            </button>
            <a
              href={profile.cvPath}
              download
              className="flex items-center justify-center rounded-xl border border-white/15 bg-vice-night/60 px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-vice-mist transition hover:border-vice-gold/50 hover:text-vice-gold sm:px-5 sm:text-xs sm:tracking-[0.18em]"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right: Interactive Terminal */}
        <div className="min-w-0 lg:col-span-5">
          <CodeCard />
        </div>
      </div>

      {/* Non-Linear Exploration Portal Row */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-2 lg:grid-cols-4">
        {portals.map((portal) => (
          <button
            key={portal.id}
            type="button"
            onClick={() => navigateTo(portal.id)}
            className={`vice-glass group flex min-w-0 flex-col justify-between rounded-2xl border border-white/12 p-4 text-left transition-all duration-300 hover:-translate-y-1 ${portal.accent}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`font-mono text-[10px] font-bold uppercase tracking-widest ${portal.kickerColor}`}>
                {portal.kicker}
              </span>
              <span className="font-mono text-xs text-vice-mist/60 transition-transform group-hover:translate-x-1 group-hover:text-vice-cream">
                →
              </span>
            </div>
            <div className="mt-2">
              <p className="font-display text-2xl tracking-wide text-vice-cream">{portal.title}</p>
              <p className="mt-0.5 font-mono text-[11px] text-vice-mist/75">{portal.meta}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

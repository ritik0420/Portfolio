import { profile } from '../data/resume'
import PalmSilhouette from './PalmSilhouette'

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-vice-pink/20 bg-vice-plum/85 py-16 backdrop-blur-2xl">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-vice-cyan via-vice-pink to-vice-orange"
        aria-hidden="true"
      />

      <PalmSilhouette
        flip
        className="pointer-events-none absolute -bottom-12 right-0 w-56 text-vice-night opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-vice-pink/40 bg-gradient-to-br from-vice-violet via-vice-magenta to-vice-orange font-display text-2xl tracking-wider text-vice-cream shadow-glow-sm">
                RK
              </span>
              <div>
                <span className="block font-display text-2xl tracking-wider text-vice-cream">{profile.name}</span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-vice-cyan">
                  {profile.title}
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-vice-mist/80">
              Full Stack Developer crafting immersive, high-performance web experiences with React, Next.js, Node.js,
              and Docker.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-vice-pink">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 font-mono text-xs uppercase tracking-wider text-vice-mist">
              <li>
                <button type="button" onClick={() => go('about')} className="transition hover:text-vice-cyan">
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('experience')} className="transition hover:text-vice-cyan">
                  Experience
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('stack')} className="transition hover:text-vice-cyan">
                  Stack
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('work')} className="transition hover:text-vice-cyan">
                  Projects
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('contact')} className="transition hover:text-vice-cyan">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-vice-cyan">
              Connect
            </h4>
            <p className="mt-4 text-sm text-vice-mist">
              <a href={`mailto:${profile.email}`} className="transition hover:text-vice-pink">
                {profile.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-vice-mist">
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="transition hover:text-vice-pink">
                {profile.phone}
              </a>
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-vice-gold">
              {profile.location}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono text-[11px] uppercase tracking-widest text-vice-mist/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-vice-pink">Designed with React &amp; Tailwind</p>
        </div>
      </div>
    </footer>
  )
}

import { useState } from 'react'
import { profile } from '../data/resume'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [dispatched, setDispatched] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Portfolio inquiry from ${name || 'visitor'}`
    const body = message || ''
    setDispatched(true)
    setTimeout(() => setDispatched(false), 4000)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${name}\nEmail: ${email}\n\n${body}`,
    )}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-vice-cyan">GET IN TOUCH</p>
          <h2 className="mt-1 font-display text-4xl uppercase tracking-wide text-vice-cream sm:text-5xl">
            Let&apos;s <span className="vice-sunset-text">Connect</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-vice-mist/85">
          Have a project in mind or want to discuss an opportunity? Send a message and I&apos;ll respond within 24
          hours.
        </p>
      </div>

      <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-12">
        {/* Left: Contact Form */}
        <div className="vice-glass-strong vice-ring relative min-w-0 overflow-hidden rounded-3xl p-5 sm:p-7 lg:col-span-7">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-vice-pink via-vice-orange to-vice-cyan" />
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-3xl tracking-wide text-vice-cream">Send a Message</h3>
              <p className="font-mono text-[11px] uppercase tracking-wider text-vice-mist/70">
                Direct Email · Response &lt; 24 Hours
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-vice-cyan/35 bg-vice-cyan/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-vice-cyan">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-vice-cyan" />
              AVAILABLE
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-vice-mist/80">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-vice-night/80 px-4 py-2.5 text-sm text-vice-cream placeholder:text-vice-mist/35 focus:border-vice-cyan/70 focus:outline-none focus:ring-1 focus:ring-vice-cyan/50"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-vice-mist/80">
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-vice-night/80 px-4 py-2.5 text-sm text-vice-cream placeholder:text-vice-mist/35 focus:border-vice-pink/70 focus:outline-none focus:ring-1 focus:ring-vice-pink/50"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-vice-mist/80">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell me about your project, timeline, or opportunity..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none rounded-xl border border-white/15 bg-vice-night/80 px-4 py-2.5 text-sm text-vice-cream placeholder:text-vice-mist/35 focus:border-vice-cyan/70 focus:outline-none focus:ring-1 focus:ring-vice-cyan/50"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-vice-pink via-vice-orange to-vice-gold py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-vice-night shadow-glow transition hover:-translate-y-0.5 hover:shadow-[0_0_45px_rgba(255,59,154,0.7)]"
            >
              Send Message →
            </button>

            {dispatched && (
              <p className="rounded-xl border border-vice-cyan/40 bg-vice-cyan/10 px-4 py-2 text-center font-mono text-xs uppercase tracking-wider text-vice-cyan">
                Opening your email client to send the message.
              </p>
            )}
          </form>
        </div>

        {/* Right: Direct Contact & Socials */}
        <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-5">
          <div className="vice-glass-strong vice-ring-cyan rounded-3xl p-6">
            <h3 className="font-display text-3xl tracking-wide text-vice-cream">Direct Contact</h3>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-vice-pink/40 bg-vice-pink/15 text-vice-pink">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-vice-mist/60">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block truncate text-sm font-medium text-vice-cream hover:text-vice-cyan"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mt-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-vice-cyan transition hover:border-vice-cyan/60"
                  >
                    {copied ? 'Copied ✓' : 'Copy Email'}
                  </button>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-vice-cyan/40 bg-vice-cyan/15 text-vice-cyan">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.608-1.288.608H17.25c-4.556 0-8.25-3.694-8.25-8.25V9.75c0-.519.232-1.006.608-1.288l1.293-.97c.363-.271.527-.734.417-1.173L7.636 2.45A1.125 1.125 0 0 0 6.545 1.5H5.25A2.25 2.25 0 0 0 3 3.75v.75Z" />
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-vice-mist/60">
                    Phone
                  </p>
                  <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-sm font-medium text-vice-cream hover:text-vice-pink">
                    {profile.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-vice-gold/40 bg-vice-gold/15 text-vice-gold">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.125-7.5 11.25-7.5 11.25S4.5 17.625 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-vice-mist/60">
                    Location
                  </p>
                  <p className="text-sm font-medium text-vice-cream">{profile.location}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="vice-glass rounded-3xl p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-vice-pink">
              SOCIAL PRESENCE
            </p>
            <div className="mt-3.5 grid grid-cols-2 gap-3">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-vice-night/70 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-vice-cream transition hover:border-vice-pink/60 hover:text-vice-pink"
              >
                <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub ↗
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-vice-night/70 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-vice-cream transition hover:border-vice-cyan/60 hover:text-vice-cyan"
              >
                <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.063 2.063 0 1.139-.925 2.065-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn ↗
              </a>
            </div>
            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-widest text-vice-mist/55">
              © {new Date().getFullYear()} {profile.name} · Designed with React &amp; Tailwind
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { AMBIENT_TRACKS, NAV_VIEWS, useNavigation } from '../context/NavigationContext'
import { profile } from '../data/resume'

function AmbientRadioPill({ ambientOn, track, toggleAmbient, cycleAmbient, compact = false }) {
  return (
    <div
      className={`items-center gap-1 rounded-full border bg-vice-plum/80 px-2.5 py-1 transition ${
        ambientOn ? 'border-vice-cyan/50 shadow-glow-cyan' : 'border-white/15'
      } ${compact ? 'flex sm:hidden' : 'hidden sm:flex'}`}
    >
      <button
        type="button"
        onClick={toggleAmbient}
        className="flex items-center gap-1.5"
        title={ambientOn ? 'Mute radio' : 'Play ambient radio'}
        aria-pressed={ambientOn}
      >
        <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
          <span className={`w-[2px] rounded-full bg-vice-pink ${ambientOn ? 'h-3 eq-bar-1' : 'h-1.5 opacity-60'}`} />
          <span className={`w-[2px] rounded-full bg-vice-orange ${ambientOn ? 'h-3 eq-bar-2' : 'h-2 opacity-60'}`} />
          <span className={`w-[2px] rounded-full bg-vice-cyan ${ambientOn ? 'h-2.5 eq-bar-3' : 'h-1 opacity-60'}`} />
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-vice-cream">
          {compact ? (ambientOn ? 'FM ON' : 'RADIO') : track.name}
        </span>
      </button>
      <button
        type="button"
        onClick={cycleAmbient}
        className="ml-0.5 rounded-full border border-white/15 px-1.5 py-0.5 font-mono text-[9px] text-vice-mist/80 transition hover:border-vice-cyan/60 hover:text-vice-cyan"
        aria-label="Switch ambient track"
        title={`Track: ${track.name}`}
      >
        {track.code}
      </button>
    </div>
  )
}

export default function TopHudBar() {
  const {
    activeView,
    visitedViews,
    mapOpen,
    setMapOpen,
    setQuickJumpOpen,
    navigateTo,
    ambientOn,
    stationIdx,
    toggleAmbient,
    cycleAmbient,
  } = useNavigation()

  const activeMeta = NAV_VIEWS.find((v) => v.id === activeView) || NAV_VIEWS[0]
  const track = AMBIENT_TRACKS[stationIdx]

  return (
    <header className="relative z-40 shrink-0 border-b border-vice-pink/20 bg-vice-night/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-3 sm:px-6 lg:px-8">
        {/* Left: Radio on mobile, Identity (RK) on sm+ */}
        <AmbientRadioPill
          ambientOn={ambientOn}
          track={track}
          toggleAmbient={toggleAmbient}
          cycleAmbient={cycleAmbient}
          compact
        />

        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="group hidden items-center gap-3 text-left sm:flex"
          aria-label="Go to Home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-vice-pink/45 bg-gradient-to-br from-vice-violet via-vice-magenta to-vice-orange p-[1px] shadow-glow-sm transition-transform group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-vice-night/90">
              <span className="font-display text-lg tracking-wider vice-sunset-text">RK</span>
            </div>
          </div>
          <div>
            <span className="block font-display text-lg leading-none tracking-[0.12em] text-vice-cream">
              RITIK KAINTURA
            </span>
            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-vice-mist/70">
              {profile.title}
            </span>
          </div>
        </button>

        {/* Center: Exploration Telemetry + Interactive Map Toggle */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-vice-plum/70 px-3 py-1 md:flex">
            <span className="h-2 w-2 rounded-full bg-vice-cyan shadow-[0_0_8px_#2df5ff]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-vice-cream">
              {activeMeta.label}
            </span>
            <span className="text-white/20">|</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-vice-mist/75">
              Explored {visitedViews.length}/{NAV_VIEWS.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMapOpen((v) => !v)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition sm:gap-2 sm:px-3.5 sm:text-[11px] ${
              mapOpen
                ? 'border-vice-cyan bg-vice-cyan text-vice-night shadow-glow-cyan'
                : 'border-vice-pink/45 bg-vice-pink/15 text-vice-cream hover:border-vice-cyan/70 hover:text-vice-cyan'
            }`}
            title="Open Interactive Exploration Map (Shortcut: M)"
          >
            <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
            </svg>
            <span>{mapOpen ? 'Close Map' : 'Explore Map'}</span>
            <kbd className="hidden rounded bg-black/30 px-1.5 py-0.5 text-[9px] text-vice-mist/80 sm:inline">M</kbd>
          </button>
        </div>

        {/* Right: Quick Jump, Ambient Audio (sm+) & CV */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setQuickJumpOpen(true)}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-vice-plum/70 px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-vice-mist transition hover:border-vice-cyan/60 hover:text-vice-cyan sm:px-3"
            title="Quick Jump Search (Ctrl+K or /)"
          >
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <span className="hidden sm:inline">Jump</span>
            <kbd className="hidden rounded border border-white/15 bg-vice-night/70 px-1.5 py-0.5 text-[9px] text-vice-mist/70 lg:inline">
              Ctrl K
            </kbd>
          </button>

          <AmbientRadioPill
            ambientOn={ambientOn}
            track={track}
            toggleAmbient={toggleAmbient}
            cycleAmbient={cycleAmbient}
          />

          <a
            href={profile.cvPath}
            download
            className="hidden rounded-full border border-vice-gold/40 bg-vice-gold/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-vice-gold transition hover:bg-vice-gold hover:text-vice-night sm:inline-flex"
          >
            CV ↓
          </a>
        </div>
      </div>
    </header>
  )
}

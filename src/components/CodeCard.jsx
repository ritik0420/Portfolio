import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { profile } from '../data/resume'

const PROMPT = 'ritik@portfolio:~$ '

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

export default function CodeCard() {
  const reduceMotion = useReducedMotion()
  const instanceId = useId()
  const cancelled = useRef(false)
  const [runId, setRunId] = useState(0)

  const [cmd1, setCmd1] = useState('')
  const [out1, setOut1] = useState('')
  const [cmd2, setCmd2] = useState('')
  const [codeLinesVisible, setCodeLinesVisible] = useState(0)

  const cmd1Full = `${PROMPT}echo $USER`
  const cmd2Full = `${PROMPT}cat developer.js`

  const replay = useCallback(() => {
    cancelled.current = true
    setCmd1('')
    setOut1('')
    setCmd2('')
    setCodeLinesVisible(0)
    setRunId((n) => n + 1)
  }, [])

  useEffect(() => {
    cancelled.current = false
    const TYPE = reduceMotion ? 0 : 18
    const TYPE_FAST = reduceMotion ? 0 : 28
    const BETWEEN = reduceMotion ? 0 : 180

    async function typeString(setter, text) {
      if (reduceMotion) {
        setter(text)
        return
      }
      for (let i = 1; i <= text.length; i++) {
        if (cancelled.current) return
        setter(text.slice(0, i))
        await sleep(TYPE)
      }
    }

    async function run() {
      await typeString(setCmd1, cmd1Full)
      if (cancelled.current) return
      await sleep(BETWEEN)
      await typeString(setOut1, profile.name)
      if (cancelled.current) return
      await sleep(BETWEEN)
      await typeString(setCmd2, cmd2Full)
      if (cancelled.current) return
      await sleep(reduceMotion ? 0 : 200)

      const totalCodeLines = 9
      if (reduceMotion) {
        setCodeLinesVisible(totalCodeLines)
      } else {
        for (let i = 1; i <= totalCodeLines; i++) {
          if (cancelled.current) return
          setCodeLinesVisible(i)
          await sleep(TYPE_FAST)
        }
      }
    }

    run()
    return () => {
      cancelled.current = true
    }
  }, [runId, reduceMotion, cmd1Full, cmd2Full])

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group/card relative w-full min-w-0"
    >
      {/* Lightweight radial aura (no continuous CSS blur animation) */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_60%_40%,rgba(255,59,154,0.22),rgba(45,245,255,0.12)_48%,transparent_72%)]"
        aria-hidden="true"
      />

      <div
        className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-vice-pink/30 bg-[#0d0518]/95 shadow-[0_20px_50px_-15px_rgba(255,59,154,0.32)] transition-[border-color,transform] duration-200 group-hover/card:border-vice-cyan/50 lg:group-hover/card:-translate-y-0.5"
        role="region"
        aria-label="Interactive developer terminal preview"
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-vice-pink via-vice-orange to-vice-cyan" />

        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-3.5 py-2.5 sm:px-4 sm:py-3">
          <div className="flex shrink-0 gap-1.5 sm:gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-vice-pink sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-vice-gold sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-vice-cyan sm:h-3 sm:w-3" />
          </div>
          <span className="min-w-0 flex-1 truncate text-center font-mono text-[10px] tracking-wider text-vice-mist/75 sm:ml-2 sm:text-left sm:text-[11px]">
            zsh — ritik@portfolio
          </span>
          <button
            type="button"
            onClick={replay}
            className="shrink-0 rounded-md border border-vice-cyan/30 bg-vice-cyan/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-vice-cyan transition hover:border-vice-pink/60 hover:bg-vice-pink/15 hover:text-vice-pink active:scale-95"
            aria-label="Replay terminal animation"
          >
            Run
          </button>
        </div>

        <div className="p-4 font-mono text-[11px] leading-relaxed sm:p-5 sm:text-[13px]">
          <TerminalLine>
            <span className="break-all text-vice-cyan">{cmd1}</span>
            {cmd1.length > 0 && cmd1.length < cmd1Full.length && <Cursor id={`${instanceId}-c1`} />}
          </TerminalLine>

          {out1.length > 0 && (
            <TerminalLine>
              <span className="text-vice-gold">{out1}</span>
              {out1.length < profile.name.length && <Cursor id={`${instanceId}-o1`} />}
            </TerminalLine>
          )}

          {cmd2.length > 0 && (
            <TerminalLine>
              <span className="break-all text-vice-cyan">{cmd2}</span>
              {codeLinesVisible === 0 && (cmd2.length < cmd2Full.length || cmd2 === cmd2Full) && (
                <Cursor id={`${instanceId}-c2`} />
              )}
            </TerminalLine>
          )}

          {codeLinesVisible > 0 && (
            <pre className="mt-3 max-w-full overflow-x-auto whitespace-pre-wrap break-words border-l-2 border-vice-pink/50 pl-3 transition-colors duration-200 group-hover/card:border-vice-cyan/70 sm:whitespace-pre [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <code className="block text-vice-cream">
                {codeLinesVisible >= 1 && (
                  <div className="terminal-code-row">
                    <span className="text-vice-pink">const</span> developer = {'{'}
                  </div>
                )}
                {codeLinesVisible >= 2 && (
                  <div className="terminal-code-row">
                    {'  '}
                    <span className="text-vice-cyan">name</span>:{' '}
                    <span className="text-vice-gold">&apos;{profile.name}&apos;</span>,
                  </div>
                )}
                {codeLinesVisible >= 3 && (
                  <div className="terminal-code-row">
                    {'  '}
                    <span className="text-vice-cyan">focus</span>:{' '}
                    <span className="text-vice-gold">&apos;Fullstack Mastery&apos;</span>,
                  </div>
                )}
                {codeLinesVisible >= 4 && (
                  <div className="terminal-code-row">
                    {'  '}
                    <span className="text-vice-cyan">skills</span>: [
                    <span className="text-vice-orange">&apos;React&apos;</span>,{' '}
                    <span className="text-vice-orange">&apos;Next.js&apos;</span>,{' '}
                    <span className="text-vice-orange">&apos;Node&apos;</span>,{' '}
                    <span className="text-vice-orange">&apos;Docker&apos;</span>],
                  </div>
                )}
                {codeLinesVisible >= 5 && (
                  <div className="terminal-code-row">
                    {'  '}
                    <span className="text-vice-cyan">passionate</span>:{' '}
                    <span className="text-vice-pink">true</span>,
                  </div>
                )}
                {codeLinesVisible >= 6 && (
                  <div className="terminal-code-row">
                    {'  '}
                    <span className="text-vice-cyan">motto</span>:{' '}
                    <span className="text-vice-gold">&quot;Build with Purpose&quot;</span>
                  </div>
                )}
                {codeLinesVisible >= 7 && <div className="terminal-code-row">{'}'};</div>}
                {codeLinesVisible >= 8 && (
                  <div className="terminal-code-row">
                    <span className="text-vice-pink">developer</span>
                    <span className="text-vice-mist">.</span>
                    <span className="text-vice-cyan">showcase</span>
                    <span className="text-vice-mist">()</span>;
                  </div>
                )}
                {codeLinesVisible >= 9 && (
                  <div className="terminal-code-row mt-1 flex items-center gap-0.5">
                    <span className="text-vice-cyan">{PROMPT}</span>
                    <span className="terminal-cursor inline-block h-3.5 w-2 translate-y-0.5 bg-vice-pink sm:h-4" aria-hidden="true" />
                  </div>
                )}
              </code>
            </pre>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-vice-plum/80 px-3.5 py-2 font-mono text-[9px] uppercase tracking-widest text-vice-mist/70 sm:px-4 sm:text-[10px]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-vice-cyan shadow-[0_0_8px_rgba(45,245,255,0.9)]" />
            AVAILABLE FOR WORK
          </span>
          <span className="text-vice-pink">FULL STACK DEV</span>
        </div>
      </div>
    </motion.div>
  )
}

function TerminalLine({ children }) {
  return (
    <div className="-mx-1 rounded px-1 py-0.5 transition-colors duration-150 hover:bg-vice-pink/[0.07]">
      {children}
    </div>
  )
}

function Cursor({ id }) {
  return (
    <span
      id={id}
      className="terminal-cursor ml-px inline-block h-3.5 w-2 translate-y-0.5 bg-vice-pink align-middle sm:h-4"
      aria-hidden="true"
    />
  )
}

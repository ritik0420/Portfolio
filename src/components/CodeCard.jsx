import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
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

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 220, damping: 24 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 220, damping: 24 })

  const handlePointerMove = (e) => {
    if (reduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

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
    const TYPE = reduceMotion ? 0 : 20
    const TYPE_FAST = reduceMotion ? 0 : 14
    const BETWEEN = reduceMotion ? 0 : 240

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
      await sleep(reduceMotion ? 0 : 280)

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
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group/card relative w-full min-w-0"
    >
      <motion.div
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-vice-pink/25 via-vice-orange/15 to-vice-cyan/20 blur-2xl"
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : {
                opacity: [0.4, 0.65, 0.4],
                scale: [1, 1.02, 1],
              }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-vice-pink/30 bg-[#0d0518]/90 shadow-[0_25px_70px_-15px_rgba(255,59,154,0.35)] backdrop-blur-2xl transition-[border-color,box-shadow] duration-300 group-hover/card:border-vice-cyan/50"
        role="region"
        aria-label="Interactive developer terminal preview"
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-vice-pink via-vice-orange to-vice-cyan" />

        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-3.5 py-2.5 sm:px-4 sm:py-3">
          <div className="flex shrink-0 gap-1.5 sm:gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-vice-pink shadow-[0_0_8px_rgba(255,59,154,0.8)] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-vice-gold shadow-[0_0_8px_rgba(255,190,85,0.8)] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-vice-cyan shadow-[0_0_8px_rgba(45,245,255,0.8)] sm:h-3 sm:w-3" />
          </div>
          <span className="min-w-0 flex-1 truncate text-center font-mono text-[10px] tracking-wider text-vice-mist/75 sm:ml-2 sm:text-left sm:text-[11px]">
            zsh — ritik@portfolio
          </span>
          <motion.button
            type="button"
            onClick={replay}
            className="shrink-0 rounded-md border border-vice-cyan/30 bg-vice-cyan/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-vice-cyan transition hover:border-vice-pink/60 hover:bg-vice-pink/15 hover:text-vice-pink focus:outline-none focus:ring-2 focus:ring-vice-cyan/50"
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
            aria-label="Replay terminal animation"
          >
            Run
          </motion.button>
        </div>

        <div className="p-4 font-mono text-[11px] leading-relaxed sm:p-5 sm:text-[13px]">
          <TerminalLine hover>
            <span className="break-all text-vice-cyan">{cmd1}</span>
            {cmd1.length > 0 && cmd1.length < cmd1Full.length && <Cursor id={`${instanceId}-c1`} />}
          </TerminalLine>

          {out1.length > 0 && (
            <TerminalLine hover>
              <span className="text-vice-gold">{out1}</span>
              {out1.length < profile.name.length && <Cursor id={`${instanceId}-o1`} />}
            </TerminalLine>
          )}

          {cmd2.length > 0 && (
            <TerminalLine hover>
              <span className="break-all text-vice-cyan">{cmd2}</span>
              {codeLinesVisible === 0 && (cmd2.length < cmd2Full.length || cmd2 === cmd2Full) && (
                <Cursor id={`${instanceId}-c2`} />
              )}
            </TerminalLine>
          )}

          {codeLinesVisible > 0 && (
            <pre className="mt-3 max-w-full overflow-x-auto whitespace-pre-wrap break-words border-l-2 border-vice-pink/50 pl-3 transition-colors duration-300 group-hover/card:border-vice-cyan/70 sm:whitespace-pre [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <code className="block text-vice-cream">
                {codeLinesVisible >= 1 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    <span className="text-vice-pink">const</span> developer = {'{'}
                  </motion.div>
                )}
                {codeLinesVisible >= 2 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    {'  '}
                    <span className="text-vice-cyan">name</span>:{' '}
                    <span className="text-vice-gold">&apos;{profile.name}&apos;</span>,
                  </motion.div>
                )}
                {codeLinesVisible >= 3 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    {'  '}
                    <span className="text-vice-cyan">focus</span>:{' '}
                    <span className="text-vice-gold">&apos;Fullstack Mastery&apos;</span>,
                  </motion.div>
                )}
                {codeLinesVisible >= 4 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    {'  '}
                    <span className="text-vice-cyan">skills</span>: [
                    <span className="text-vice-orange">&apos;React&apos;</span>,{' '}
                    <span className="text-vice-orange">&apos;Next.js&apos;</span>,{' '}
                    <span className="text-vice-orange">&apos;Node&apos;</span>,{' '}
                    <span className="text-vice-orange">&apos;Docker&apos;</span>],
                  </motion.div>
                )}
                {codeLinesVisible >= 5 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    {'  '}
                    <span className="text-vice-cyan">passionate</span>:{' '}
                    <span className="text-vice-pink">true</span>,
                  </motion.div>
                )}
                {codeLinesVisible >= 6 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    {'  '}
                    <span className="text-vice-cyan">motto</span>:{' '}
                    <span className="text-vice-gold">&quot;Build with Purpose&quot;</span>
                  </motion.div>
                )}
                {codeLinesVisible >= 7 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    {'}'};
                  </motion.div>
                )}
                {codeLinesVisible >= 8 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row"
                  >
                    <span className="text-vice-pink">developer</span>
                    <span className="text-vice-mist">.</span>
                    <span className="text-vice-cyan">showcase</span>
                    <span className="text-vice-mist">()</span>;
                  </motion.div>
                )}
                {codeLinesVisible >= 9 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="terminal-code-row mt-1 flex items-center gap-0.5"
                  >
                    <span className="text-vice-cyan">{PROMPT}</span>
                    <span className="terminal-cursor inline-block h-3.5 w-2 translate-y-0.5 bg-vice-pink sm:h-4" aria-hidden="true" />
                  </motion.div>
                )}
              </code>
            </pre>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-vice-plum/70 px-3.5 py-2 font-mono text-[9px] uppercase tracking-widest text-vice-mist/70 sm:px-4 sm:text-[10px]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-vice-cyan shadow-[0_0_8px_rgba(45,245,255,0.9)]" />
            AVAILABLE FOR WORK
          </span>
          <span className="text-vice-pink">FULL STACK DEV</span>
        </div>

        {!reduceMotion && (
          <div
            className="terminal-card-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
            aria-hidden="true"
          />
        )}
      </div>
    </motion.div>
  )
}

function TerminalLine({ children, hover }) {
  return (
    <div
      className={
        hover ? '-mx-1 rounded px-1 py-0.5 transition-colors duration-200 hover:bg-vice-pink/[0.07]' : ''
      }
    >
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

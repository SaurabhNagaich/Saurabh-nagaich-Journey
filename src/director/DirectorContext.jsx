import { createContext, useCallback, useEffect, useRef, useState } from 'react'
import { SCENES } from '../data/profile'

export const DirectorContext = createContext(null)

// The finale scene has an effectively infinite duration (it's the resting
// end-state, not a timed phase), so autoplay should never try to advance
// past it.
const isFinale = (index) => SCENES[index]?.id === 'finale'

export function DirectorProvider({ children }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(0) // ms elapsed within current scene
  const [hasStarted, setHasStarted] = useState(false)

  const rafRef = useRef(null)
  const lastTickRef = useRef(null)

  const scene = SCENES[index]
  const sceneProgress = scene ? Math.min(elapsed / scene.duration, 1) : 0

  const overallElapsed =
    SCENES.slice(0, index).reduce((sum, s) => sum + s.duration, 0) + elapsed
  const totalDuration = SCENES.reduce(
    (sum, s, i) => sum + (isFinale(i) ? 0 : s.duration),
    0
  )
  const overallProgress = totalDuration > 0 ? Math.min(overallElapsed / totalDuration, 1) : 0

  const goTo = useCallback((nextIndex) => {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, nextIndex))
    setIndex(clamped)
    setElapsed(0)
    lastTickRef.current = null
  }, [])

  const next = useCallback(() => {
    setIndex((i) => Math.min(SCENES.length - 1, i + 1))
    setElapsed(0)
    lastTickRef.current = null
  }, [])

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1))
    setElapsed(0)
    lastTickRef.current = null
  }, [])

  const restart = useCallback(() => {
    setIndex(0)
    setElapsed(0)
    lastTickRef.current = null
    setPlaying(true)
    setHasStarted(true)
  }, [])

  const play = useCallback(() => {
    setHasStarted(true)
    setPlaying(true)
  }, [])

  const pause = useCallback(() => setPlaying(false), [])

  const togglePlaying = useCallback(() => {
    setHasStarted(true)
    setPlaying((p) => !p)
  }, [])

  // Seek to an absolute point in the overall film timeline (ms).
  const seekToOverall = useCallback((targetMs) => {
    let remaining = Math.max(0, targetMs)
    for (let i = 0; i < SCENES.length; i++) {
      const dur = isFinale(i) ? Infinity : SCENES[i].duration
      if (remaining <= dur || i === SCENES.length - 1) {
        setIndex(i)
        setElapsed(Math.min(remaining, isFinale(i) ? 0 : dur))
        lastTickRef.current = null
        return
      }
      remaining -= dur
    }
  }, [])

  // Main autoplay loop.
  useEffect(() => {
    if (!playing || !hasStarted) {
      lastTickRef.current = null
      return
    }

    const tick = (now) => {
      if (lastTickRef.current == null) lastTickRef.current = now
      const dt = now - lastTickRef.current
      lastTickRef.current = now

      setElapsed((prevElapsed) => {
        const dur = scene?.duration ?? 0
        const nextElapsed = prevElapsed + dt
        if (!isFinale(index) && nextElapsed >= dur) {
          // Advance to next scene on the following tick.
          queueMicrotask(() => {
            setIndex((i) => Math.min(SCENES.length - 1, i + 1))
            setElapsed(0)
          })
          return prevElapsed
        }
        return nextElapsed
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, hasStarted, index, scene?.duration])

  const value = {
    scenes: SCENES,
    index,
    scene,
    sceneProgress,
    overallProgress,
    overallElapsed,
    totalDuration,
    playing,
    hasStarted,
    isFinale: isFinale(index),
    goTo,
    next,
    prev,
    restart,
    play,
    pause,
    togglePlaying,
    seekToOverall,
  }

  return <DirectorContext.Provider value={value}>{children}</DirectorContext.Provider>
}

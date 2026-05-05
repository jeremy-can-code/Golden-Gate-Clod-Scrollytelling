import { useState, useRef, useEffect, useCallback } from 'react'

/**
 * FT-style scrollytelling layout.
 *
 * Props:
 *   steps: Array of { text: JSX, visual: JSX }
 *     - text: shown in the sticky left card, updates per active step
 *     - visual: shown in the right column for this scroll beat
 *
 * Layout: left 38% sticky | right 62% scrolling
 * The active step is determined by which .scrolly-step div is most
 * visible in the viewport, tracked via IntersectionObserver.
 */
export default function ScrollySection({ steps }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const stepRefs = useRef([])

  const handleIntersect = useCallback((entries) => {
    // Pick the entry with the largest intersection ratio
    let best = null
    let bestRatio = 0
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
        bestRatio = entry.intersectionRatio
        best = entry
      }
    }
    if (best) {
      const idx = parseInt(best.target.dataset.stepIdx, 10)
      setActiveIdx(idx)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersect, {
      threshold: [0.2, 0.5, 0.8],
      rootMargin: '-10% 0px -10% 0px',
    })
    stepRefs.current.forEach(el => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [handleIntersect])

  return (
    <div className="scrolly-container">
      {/* Sticky left: text card */}
      <div className="scrolly-left">
        <div className="step-card">
          {steps[activeIdx]?.text}
        </div>
      </div>

      {/* Right: visual steps */}
      <div className="scrolly-right">
        {steps.map((step, i) => (
          <div
            key={i}
            className="scrolly-step"
            data-step-idx={i}
            ref={el => { stepRefs.current[i] = el }}
          >
            {step.visual}
          </div>
        ))}
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../context/themeContext.jsx'
import pdf from '../assets/Final_Resume.pdf'
import preview from '../assets/optimized/resume-preview.webp'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const closed = .08
const initialPose = { progress: closed, hinge: .76 }

export default function ResumePeel() {
  const { isDarkMode } = useTheme()
  const stageRef = useRef(null)
  const visualRef = useRef(initialPose)
  const dragRef = useRef(null)
  const frameRef = useRef(0)
  const suppressClick = useRef(false)
  const [pose, setPose] = useState(initialPose)
  const open = pose.progress >= .95

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  function update(progress, hinge = visualRef.current.hinge) {
    const next = { progress: clamp(progress, closed, 1), hinge: clamp(hinge, .14, .86) }
    visualRef.current = next
    setPose(next)
  }

  function settle(target) {
    cancelAnimationFrame(frameRef.current)
    const start = visualRef.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update(target)
      return
    }
    const started = performance.now()
    const step = timestamp => {
      const t = clamp((timestamp - started) / 370, 0, 1)
      const ease = 1 - (1 - t) ** 3
      update(start.progress + (target - start.progress) * ease, start.hinge)
      if (t < 1) frameRef.current = requestAnimationFrame(step)
    }
    frameRef.current = requestAnimationFrame(step)
  }

  function pointerDown(event) {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    cancelAnimationFrame(frameRef.current)
    const height = stageRef.current.getBoundingClientRect().height
    dragRef.current = { id: event.pointerId, y: event.clientY, x: event.clientX, height, start: visualRef.current.progress, moved: false }
    suppressClick.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function pointerMove(event) {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    const delta = event.clientY - drag.y
    if (Math.abs(delta) + Math.abs(event.clientX - drag.x) < 5 && !drag.moved) return
    drag.moved = true
    suppressClick.current = true
    const rect = stageRef.current.getBoundingClientRect()
    update(drag.start + delta / (drag.height * .40), (event.clientX - rect.left) / rect.width)
  }

  function pointerEnd(event) {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    if (drag.moved) {
      suppressClick.current = true
      settle(visualRef.current.progress > .48 ? 1 : closed)
    }
  }

  function pointerCancel() {
    if (!dragRef.current) return
    const start = dragRef.current.start
    dragRef.current = null
    suppressClick.current = false
    settle(start > .48 ? 1 : closed)
  }

  function toggle(event) {
    if (suppressClick.current && event.detail !== 0) {
      suppressClick.current = false
      return
    }
    suppressClick.current = false
    settle(visualRef.current.progress > .48 ? closed : 1)
  }

  const p = pose.progress
  const hingeX = pose.hinge * 1000
  const topY = 286 - 244 * p
  const leftY = 300 + 250 * p - (pose.hinge - .5) * 16
  const rightY = 300 + 250 * p + (pose.hinge - .5) * 16
  const tipY = 330 + 230 * p
  const topLines = [1, 2, 3, 4].map(line => `M0 ${topY * line / 5}H1000`).join(' ')
  const bottomLines = [.22, .44, .66, .83].map(amount =>
    `M0 ${leftY + (600 - leftY) * amount}L${hingeX} ${tipY + (600 - tipY) * amount}L1000 ${rightY + (600 - rightY) * amount}`
  ).join(' ')

  return (
    <section id="Resume" className="portfolio-canvas interaction-section resume-section" data-theme={isDarkMode ? 'dark' : 'light'}>
      <header className="interaction-heading">
        <div>
          <span className="project-board-index">✦ 04 / RÉSUMÉ</span>
          <h2 className="project-board-title">A résumé, <em>unfolded.</em></h2>
        </div>
        <a href={pdf} target="_blank" rel="noopener noreferrer" className="resume-open-link">Open PDF <span aria-hidden="true">↗</span></a>
      </header>

      <div className="resume-peel-stage" ref={stageRef} data-open={open ? 'true' : 'false'}>
        <div className="resume-color-field" aria-hidden="true"/>
        <div className="resume-preview-sheet" style={{ '--paper-angle': `${-8 + 3 * p}deg` }}>
          <img src={preview} width={849} height={1200} alt="Preview of Vaagishwar M's current one-page résumé" loading="lazy" decoding="async" />
        </div>
        <span className="resume-preview-label" aria-hidden="true">01 / 01<br/>LATEST RÉSUMÉ</span>
        <svg className="resume-folds" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <path className="resume-paper" d={`M0 0H1000V${topY}H0Z`} />
          <path className="resume-paper-lines" d={topLines}/>
          <path className="resume-paper" d={`M0 ${leftY} L${hingeX} ${tipY} L1000 ${rightY} V600 H0Z`}/>
          <path className="resume-paper-lines" d={bottomLines}/>
          <path className="resume-fold-edge" d={`M0 ${leftY} L${hingeX} ${tipY} L1000 ${rightY}`}/>
        </svg>
        <span className="resume-fold-caption" aria-hidden="true">A LITTLE MORE ABOUT ME <span>·</span> DRAG THE FOLD</span>
        <button type="button" className="resume-peel-handle" aria-label={open ? 'Close résumé preview; drag up or press Enter' : 'Reveal résumé preview; drag down or press Enter'} aria-pressed={open}
          style={{left: `${pose.hinge * 100}%`, top: `${tipY / 6}%`}}
          onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerCancel} onLostPointerCapture={pointerCancel} onClick={toggle}>
          <span aria-hidden="true" className="resume-grip">⋮⋮</span>
          <span>{open ? 'Drag up' : 'Drag down'}</span><span aria-hidden="true">{open ? '↑' : '↓'}</span>
        </button>
      </div>
      <div className="resume-peel-footer"><span>Hold &amp; drag the handle, or tap it to unfold.</span><a href={pdf} download="Vaagishwar_M_Resume.pdf">Download résumé ↓</a></div>
    </section>
  )
}

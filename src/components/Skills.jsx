import { useEffect, useRef } from 'react'
import { useTheme } from '../context/themeContext.jsx'

const skills = [
  ['Java', 'languages', true], ['Python', 'languages'], ['JavaScript', 'languages', true], ['SQL', 'languages'],
  ['React.js', 'frontend', true], ['HTML5', 'frontend'], ['CSS3', 'frontend'], ['Tailwind CSS', 'frontend', true], ['Bootstrap', 'frontend'], ['Axios', 'frontend'],
  ['Node.js', 'backend', true], ['Express.js', 'backend'], ['REST APIs', 'backend'], ['JWT', 'backend'], ['Firebase Authentication', 'backend', true], ['Cloud Firestore', 'backend'],
  ['MongoDB', 'tools', true], ['MySQL', 'tools'], ['Git', 'tools'], ['GitHub', 'tools', true], ['Postman', 'tools'], ['Firebase Hosting', 'tools'],
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function Skills() {
  const { isDarkMode } = useTheme()
  const cloudRef = useRef(null)

  useEffect(() => {
    const cloud = cloudRef.current
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const pills = [...cloud.querySelectorAll('[data-skill-pill]')]
    let frame = 0
    let point = null

    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      point = null
      for (const pill of pills) {
        pill.style.removeProperty('--sx')
        pill.style.removeProperty('--sy')
        pill.style.removeProperty('--dx')
        pill.style.removeProperty('--dy')
        pill.removeAttribute('data-active')
      }
    }

    const update = () => {
      frame = 0
      if (!point || !media.matches) return
      const bounds = cloud.getBoundingClientRect()
      const px = point.x - bounds.left
      const py = point.y - bounds.top
      // offset geometry is not affected by transforms, so interacting pills don't
      // jitter or repeatedly intercept each other as their shapes deform.
      const boxes = pills.map(pill => {
        const w = pill.offsetWidth, h = pill.offsetHeight
        return { pill, x: pill.offsetLeft + w / 2, y: pill.offsetTop + h / 2, w, h }
      })
      const active = boxes.find(box => Math.abs(px - box.x) <= box.w / 2 + 3 && Math.abs(py - box.y) <= box.h / 2 + 3)
      for (const box of boxes) {
        let dx = 0, dy = 0, sx = 1, sy = 1
        if (active === box) {
          dx = clamp((px - box.x) * .065, -5, 5)
          dy = clamp((py - box.y) * .09, -4, 4)
          sx = 1.105
          sy = 1.045
          box.pill.setAttribute('data-active', '')
        } else {
          box.pill.removeAttribute('data-active')
          if (active) {
            const cx = box.x - active.x, cy = box.y - active.y
            const edgeX = Math.max(0, Math.abs(cx) - (box.w + active.w) / 2)
            const edgeY = Math.max(0, Math.abs(cy) - (box.h + active.h) / 2)
            const influence = clamp(1 - Math.hypot(edgeX, edgeY) / 105, 0, 1) ** 1.7
            const direction = Math.hypot(cx, cy) || 1
            dx = cx / direction * 13 * influence
            dy = cy / direction * 11 * influence
            sx = 1 - .075 * influence
            sy = 1 - .045 * influence
          }
        }
        box.pill.style.setProperty('--dx', `${dx.toFixed(2)}px`)
        box.pill.style.setProperty('--dy', `${dy.toFixed(2)}px`)
        box.pill.style.setProperty('--sx', sx.toFixed(3))
        box.pill.style.setProperty('--sy', sy.toFixed(3))
      }
    }

    const move = event => {
      if (!media.matches || event.pointerType !== 'mouse') return
      point = { x: event.clientX, y: event.clientY }
      if (!frame) frame = requestAnimationFrame(update)
    }
    cloud.addEventListener('pointermove', move, { passive: true })
    cloud.addEventListener('pointerleave', reset)
    media.addEventListener('change', reset)
    return () => {
      cloud.removeEventListener('pointermove', move)
      cloud.removeEventListener('pointerleave', reset)
      media.removeEventListener('change', reset)
      reset()
    }
  }, [])

  return (
    <section id="Skills" className="portfolio-canvas interaction-section skills-section" data-theme={isDarkMode ? 'dark' : 'light'}>
      <header className="interaction-heading">
        <div>
          <span className="project-board-index">✳ 03 / TOOLKIT</span>
          <h2 className="project-board-title">Skills <em>I build with.</em></h2>
        </div>
        <span className="interaction-tip" aria-hidden="true"><span className="tip-cursor">↗</span> Hover to feel the flow</span>
      </header>
      <ul className="skill-cloud" ref={cloudRef} aria-label="Technical skills">
        {skills.map(([skill, group, filled]) =>
          <li key={skill} data-skill-pill data-group={group} className={`skill-pill${filled ? ' skill-pill-filled' : ''}`}>{skill}</li>
        )}
      </ul>
      <div className="skill-legend" aria-hidden="true">
        <span><i data-group="languages"/>Languages</span><span><i data-group="frontend"/>Frontend</span><span><i data-group="backend"/>Backend</span><span><i data-group="tools"/>Databases &amp; tools</span>
      </div>
    </section>
  )
}

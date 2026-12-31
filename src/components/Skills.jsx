import { useEffect, useRef } from 'react'
import { springValue, styleEffect } from 'motion'
import { useTheme } from '../context/themeContext.jsx'
import { attractionVector } from '../utils/attractionField.js'

const skills = [
  ['React.js', 'frontend', true], ['Java', 'languages', true], ['MongoDB', 'tools', true], ['REST APIs', 'backend'],
  ['Python', 'languages'], ['Tailwind CSS', 'frontend', true], ['Node.js', 'backend', true], ['SQL', 'languages'],
  ['GitHub', 'tools', true], ['CSS3', 'frontend'], ['JWT', 'backend'], ['JavaScript', 'languages', true],
  ['MySQL', 'tools'], ['Express.js', 'backend'], ['HTML5', 'frontend'], ['Firebase Authentication', 'backend', true],
  ['Postman', 'tools'], ['Axios', 'frontend'], ['Cloud Firestore', 'backend'], ['Git', 'tools'],
  ['Bootstrap', 'frontend'], ['Firebase Hosting', 'tools'],
]
const groupNames = { languages: 'Programming languages', frontend: 'Frontend', backend: 'Backend', tools: 'Databases & tools' }
const springOptions = { stiffness: 340, damping: 26, mass: .65, restDelta: .05, restSpeed: .05 }

export default function Skills() {
  const { isDarkMode } = useTheme()
  const cloudRef = useRef(null)
  const legendRef = useRef(null)

  useEffect(() => {
    const cloud = cloudRef.current
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const slots = [...cloud.querySelectorAll('[data-skill-slot]')]

    // Motion owns the spring integration and transform rendering. The field
    // supplies only the desired x/y position; no scale is ever set.
    const items = slots.map(slot => {
      const pill = slot.querySelector('[data-skill-pill]')
      const x = springValue(0, springOptions)
      const y = springValue(0, springOptions)
      const unbind = styleEffect(pill, { x, y })
      return { slot, pill, x, y, unbind, cx: 0, cy: 0, targetX: 0, targetY: 0 }
    })
    let point = null, frame = 0, focused = null, fieldActive = false

    function measure() {
      for (const item of items) {
        item.cx = item.slot.offsetLeft + item.slot.offsetWidth / 2
        item.cy = item.slot.offsetTop + item.slot.offsetHeight / 2
      }
    }

    function focusGroup(slot) {
      if (focused === slot) return
      focused = slot
      const group = slot?.dataset.group
      if (group) {
        cloud.dataset.activeGroup = group
        legendRef.current.dataset.activeGroup = group
      } else {
        cloud.removeAttribute('data-active-group')
        legendRef.current.removeAttribute('data-active-group')
      }
      for (const { slot: hit, pill } of items) {
        pill.toggleAttribute('data-active', !!slot && hit === slot)
        pill.toggleAttribute('data-match', !!group && hit.dataset.group === group)
        pill.toggleAttribute('data-muted', !!group && hit.dataset.group !== group)
      }
    }

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      point = null
      fieldActive = false
      focusGroup(null)
      // A synchronous jump cancels even in-flight springs. No stuck offset,
      // dimming or hover transform on blur or after scrolling out of the field.
      for (const item of items) {
        item.targetX = 0
        item.targetY = 0
        item.x.jump(0)
        item.y.jump(0)
        item.pill.removeAttribute('data-attraction')
      }
    }

    function updateField() {
      frame = 0
      if (!point || !fieldActive || reduced.matches) return
      const bounds = cloud.getBoundingClientRect()
      const px = point.x - bounds.left
      const py = point.y - bounds.top
      for (const item of items) {
        const target = attractionVector(px - item.cx, py - item.cy)
        if (Math.abs(target.x - item.targetX) > .05 || (target.x === 0 && item.targetX !== 0)) {
          item.targetX = target.x
          item.x.set(target.x)
        }
        if (Math.abs(target.y - item.targetY) > .05 || (target.y === 0 && item.targetY !== 0)) {
          item.targetY = target.y
          item.y.set(target.y)
        }
        item.pill.toggleAttribute('data-attraction', Math.hypot(target.x, target.y) > .15)
      }
    }

    function move(event) {
      if (!hover.matches || event.pointerType !== 'mouse') { reset(); return }
      const slot = event.target.closest?.('[data-skill-slot]')
      focusGroup(slot && cloud.contains(slot) ? slot : null)
      if (reduced.matches) return
      // Stable slots and their visible pills both accept hover while the
      // springs pull each pill toward the cursor.
      if (!fieldActive) measure()
      fieldActive = true
      point = { x: event.clientX, y: event.clientY }
      if (!frame) frame = requestAnimationFrame(updateField)
    }

    function outside(event) {
      if ((fieldActive || focused) && !cloud.contains(event.target)) reset()
    }

    function out(event) {
      if (!(event.relatedTarget instanceof Element) || !cloud.contains(event.relatedTarget)) reset()
    }

    function resize() { reset(); measure() }
    const observer = new ResizeObserver(resize)
    observer.observe(cloud)
    slots.forEach(slot => observer.observe(slot))
    measure()
    cloud.addEventListener('pointermove', move, { passive: true })
    cloud.addEventListener('pointerleave', reset)
    cloud.addEventListener('pointerout', out)
    document.addEventListener('pointermove', outside, { passive: true, capture: true })
    document.addEventListener('visibilitychange', reset)
    window.addEventListener('blur', reset)
    window.addEventListener('scroll', reset, { passive: true, capture: true })
    window.addEventListener('pointercancel', reset)
    hover.addEventListener('change', resize)
    reduced.addEventListener('change', resize)

    return () => {
      reset()
      observer.disconnect()
      cloud.removeEventListener('pointermove', move)
      cloud.removeEventListener('pointerleave', reset)
      cloud.removeEventListener('pointerout', out)
      document.removeEventListener('pointermove', outside, true)
      document.removeEventListener('visibilitychange', reset)
      window.removeEventListener('blur', reset)
      window.removeEventListener('scroll', reset, true)
      window.removeEventListener('pointercancel', reset)
      hover.removeEventListener('change', resize)
      reduced.removeEventListener('change', resize)
      for (const item of items) {
        item.unbind()
        item.x.destroy()
        item.y.destroy()
        item.pill.style.removeProperty('transform')
        item.pill.style.removeProperty('translate')
      }
    }
  }, [])

  return (
    <section id="Skills" className="portfolio-canvas interaction-section skills-section" data-theme={isDarkMode ? 'dark' : 'light'}>
      <header className="interaction-heading">
        <div>
          <span className="project-board-index">✳ 03 / TOOLKIT</span>
          <h2 className="project-board-title">Skills <em>I build with.</em></h2>
        </div>
        <span className="interaction-tip" aria-hidden="true"><span className="tip-cursor">↗</span> Move your cursor across the skills</span>
      </header>
      <div className="skill-cloud-wrap">
        <ul className="skill-cloud" ref={cloudRef} aria-label="Technical skills">
          {skills.map(([skill, group, filled]) =>
            <li key={skill} data-skill-slot data-group={group} aria-label={`${skill}, ${groupNames[group]}`} className="skill-slot">
              <span data-skill-pill data-group={group} className={`skill-pill${filled ? ' skill-pill-filled' : ''}`}>{skill}</span>
            </li>
          )}
        </ul>
      </div>
      <div className="skill-legend" ref={legendRef} aria-hidden="true">
        {Object.entries(groupNames).map(([group, label]) => <span data-legend-group={group} key={group}><i data-group={group}/>{label}</span>)}
      </div>
    </section>
  )
}

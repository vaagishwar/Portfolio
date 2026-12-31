import { useEffect, useRef } from 'react'
import { spring } from 'motion'
import { useTheme } from '../context/themeContext.jsx'

// Mixed on purpose. Hover reveals the category without resizing the pill.
const skills = [
  ['React.js', 'frontend', true], ['Java', 'languages', true], ['MongoDB', 'tools', true], ['REST APIs', 'backend'],
  ['Python', 'languages'], ['Tailwind CSS', 'frontend', true], ['Node.js', 'backend', true], ['SQL', 'languages'],
  ['GitHub', 'tools', true], ['CSS3', 'frontend'], ['JWT', 'backend'], ['JavaScript', 'languages', true],
  ['MySQL', 'tools'], ['Express.js', 'backend'], ['HTML5', 'frontend'], ['Firebase Authentication', 'backend', true],
  ['Postman', 'tools'], ['Axios', 'frontend'], ['Cloud Firestore', 'backend'], ['Git', 'tools'],
  ['Bootstrap', 'frontend'], ['Firebase Hosting', 'tools'],
]
const groupNames = { languages: 'Programming languages', frontend: 'Frontend', backend: 'Backend', tools: 'Databases & tools' }

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

// The wave is clipped within the pill. It never changes its dimensions.
function wavePath(progress) {
  const x = -18 + 140 * clamp(progress, 0, 1)
  return `M0 0 H${x - 4} C${x+13} 6 ${x-10} 13 ${x+3} 20 S${x+13} 33 ${x-2} 40 H0 Z`
}

export default function Skills() {
  const { isDarkMode } = useTheme()
  const cloudRef = useRef(null)
  const legendRef = useRef(null)

  useEffect(() => {
    const cloud = cloudRef.current
    const pills = [...cloud.querySelectorAll('[data-skill-pill]')]
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let active = null, frame = 0

    function reset() {
      if (!active && !frame && !cloud.hasAttribute('data-active-group')) return
      cancelAnimationFrame(frame)
      frame = 0
      active = null
      cloud.removeAttribute('data-active-group')
      legendRef.current.removeAttribute('data-active-group')
      for (const pill of pills) {
        for (const attr of ['data-active','data-match','data-muted','data-ripple']) pill.removeAttribute(attr)
        for (const prop of ['--ripple-x','--ripple-y','--ripple-rotation','--ink-x','--ink-y']) pill.style.removeProperty(prop)
        const path = pill.querySelector('path')
        path.removeAttribute('d')
        path.removeAttribute('transform')
      }
    }

    function adjacent(pill) {
      // Only previous/next on the same row and the nearest overlapping
      // pill directly above and below can receive the ripple.
      const read = element => ({ element, left: element.offsetLeft, top: element.offsetTop,
        right: element.offsetLeft + element.offsetWidth, bottom: element.offsetTop + element.offsetHeight,
        x: element.offsetLeft + element.offsetWidth / 2, y: element.offsetTop + element.offsetHeight / 2 })
      const center = read(pill), boxes = pills.filter(p => p !== pill).map(read)
      const row = boxes.filter(b => Math.abs(center.y - b.y) < 5)
      const result = []
      const left = row.filter(b => b.right <= center.left + 2).sort((a,b) => b.right-a.right)[0]
      const right = row.filter(b => b.left >= center.right - 2).sort((a,b) => a.left-b.left)[0]
      if (left && center.left-left.right < 26) result.push({ box: left, x: -5, y: 0, rotate: -1.6 })
      if (right && right.left-center.right < 26) result.push({ box: right, x: 5, y: 0, rotate: 1.6 })
      for (const sign of [-1, 1]) {
        const nearest = boxes
          .filter(b => Math.min(b.right,center.right)-Math.max(b.left,center.left) > 10)
          .map(b => ({ box: b, gap: sign === -1 ? center.top-b.bottom : b.top-center.bottom }))
          .filter(c => c.gap >= -2 && c.gap < 26)
          .sort((a,b) => a.gap-b.gap || Math.abs(a.box.x-center.x)-Math.abs(b.box.x-center.x))[0]
        if (nearest) result.push({ box: nearest.box, x: 0, y: 5*sign, rotate: .8*sign })
      }
      return result
    }

    function show(pill,event) {
      if (active === pill) return
      reset()
      active = pill
      const group = pill.dataset.group
      cloud.dataset.activeGroup = group
      legendRef.current.dataset.activeGroup = group
      for (const item of pills) {
        item.toggleAttribute('data-active', item === pill)
        item.toggleAttribute('data-match', item.dataset.group === group)
        item.toggleAttribute('data-muted', item.dataset.group !== group)
      }
      const path = pill.querySelector('path')
      const rect = pill.getBoundingClientRect()
      if (event.clientX > rect.left+rect.width/2) path.setAttribute('transform','translate(100 0) scale(-1 1)')
      if (reduced.matches) {
        path.setAttribute('d', 'M0 0H100V40H0Z')
        return
      }
      for (const contact of adjacent(pill)) {
        const neighbor = contact.box.element
        neighbor.style.setProperty('--ripple-x', `${contact.x}px`)
        neighbor.style.setProperty('--ripple-y', `${contact.y}px`)
        neighbor.style.setProperty('--ripple-rotation', `${contact.rotate}deg`)
        neighbor.setAttribute('data-ripple','')
      }
      const wave = spring({ keyframes: [0, 1], stiffness: 140, damping: 22, mass: .8, restDelta: .002, restSpeed: .02 })
      const start = performance.now()
      const render = time => {
        frame = 0
        if (active !== pill) return
        const sample = wave.next(Math.max(0,time-start))
        path.setAttribute('d', sample.done ? 'M0 0H100V40H0Z' : wavePath(sample.value))
        if (!sample.done) frame = requestAnimationFrame(render)
      }
      frame = requestAnimationFrame(render)
    }

    function move(event) {
      if (!hover.matches || event.pointerType !== 'mouse') { reset(); return }
      const pill = event.target.closest?.('[data-skill-pill]')
      if (!pill || !cloud.contains(pill)) { reset(); return }
      show(pill,event)
      const bounds = pill.getBoundingClientRect()
      pill.style.setProperty('--ink-x', `${clamp((event.clientX-bounds.left)/bounds.width,0,1)*100}%`)
      pill.style.setProperty('--ink-y', `${clamp((event.clientY-bounds.top)/bounds.height,0,1)*100}%`)
    }
    function outside(event) {
      if (active && (!event.target.closest?.('[data-skill-pill]') || !cloud.contains(event.target))) reset()
    }
    function out(event) {
      if (!(event.relatedTarget instanceof Element) || !cloud.contains(event.relatedTarget) || !event.relatedTarget.closest('[data-skill-pill]')) reset()
    }
    cloud.addEventListener('pointermove', move, { passive:true })
    cloud.addEventListener('pointerleave', reset)
    cloud.addEventListener('pointerout', out)
    document.addEventListener('pointermove', outside, { passive:true, capture:true })
    document.addEventListener('pointerout', out)
    document.addEventListener('visibilitychange', reset)
    window.addEventListener('blur', reset)
    window.addEventListener('scroll', reset, { passive:true, capture:true })
    window.addEventListener('pointercancel', reset)
    window.addEventListener('resize', reset)
    hover.addEventListener('change', reset)
    reduced.addEventListener('change', reset)
    return () => {
      reset()
      cloud.removeEventListener('pointermove', move)
      cloud.removeEventListener('pointerleave', reset)
      cloud.removeEventListener('pointerout', out)
      document.removeEventListener('pointermove', outside, true)
      document.removeEventListener('pointerout', out)
      document.removeEventListener('visibilitychange', reset)
      window.removeEventListener('blur', reset)
      window.removeEventListener('scroll', reset, true)
      window.removeEventListener('pointercancel', reset)
      window.removeEventListener('resize', reset)
      hover.removeEventListener('change', reset)
      reduced.removeEventListener('change', reset)
    }
  }, [])

  return (
    <section id="Skills" className="portfolio-canvas interaction-section skills-section" data-theme={isDarkMode ? 'dark' : 'light'}>
      <header className="interaction-heading">
        <div>
          <span className="project-board-index">✳ 03 / TOOLKIT</span>
          <h2 className="project-board-title">Skills <em>I build with.</em></h2>
        </div>
        <span className="interaction-tip" aria-hidden="true"><span className="tip-cursor">↗</span> Hover to discover the group</span>
      </header>
      <div className="skill-cloud-wrap">
        <ul className="skill-cloud" ref={cloudRef} aria-label="Technical skills">
          {skills.map(([skill, group, filled]) =>
            <li key={skill} data-skill-pill data-group={group} aria-label={`${skill}, ${groupNames[group]}`} className={`skill-pill${filled ? ' skill-pill-filled' : ''}`}>
              <svg className="skill-ink-wave" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path/></svg>
              <span className="skill-label">{skill}</span>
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

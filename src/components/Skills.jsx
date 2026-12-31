import { useEffect, useRef } from 'react'
import { spring } from 'motion'
import { useTheme } from '../context/themeContext.jsx'

// Mixed on purpose. The category is revealed only while interacting.
const skills = [
  ['React.js', 'frontend', true], ['Java', 'languages', true], ['MongoDB', 'tools', true], ['REST APIs', 'backend'],
  ['Python', 'languages'], ['Tailwind CSS', 'frontend', true], ['Node.js', 'backend', true], ['SQL', 'languages'],
  ['GitHub', 'tools', true], ['CSS3', 'frontend'], ['JWT', 'backend'], ['JavaScript', 'languages', true],
  ['MySQL', 'tools'], ['Express.js', 'backend'], ['HTML5', 'frontend'], ['Firebase Authentication', 'backend', true],
  ['Postman', 'tools'], ['Axios', 'frontend'], ['Cloud Firestore', 'backend'], ['Git', 'tools'],
  ['Bootstrap', 'frontend'], ['Firebase Hosting', 'tools'],
]
const groupNames = { languages: 'Programming languages', frontend: 'Frontend', backend: 'Backend', tools: 'Databases & tools' }
const rest = [0, 0, 0, 0, 0, 0]
const opposite = { left: 'right', right: 'left', up: 'down', down: 'up' }
const sideIndex = { left: 2, right: 3, up: 4, down: 5 }
const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const overlap = (a, b, c, d) => Math.min(b, d) - Math.max(a, c)
const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < .02)

// Independent contour edges, not scaled text. Negative bulges compress a cap.
function pillPath(w, h, [, , left, right, top, bottom]) {
  const r = h / 2, k = .5523
  const x0 = -left, x1 = w + right, y0 = -top, y1 = h + bottom, mid = (y0 + y1) / 2
  const l = Math.min(w / 2, r), rr = Math.max(w / 2, w - r)
  return `M${l} ${y0} H${rr} C${rr + (x1 - rr) * k} ${y0} ${x1} ${mid - (mid - y0) * k} ${x1} ${mid}
    C${x1} ${mid + (y1 - mid) * k} ${rr + (x1 - rr) * k} ${y1} ${rr} ${y1} H${l}
    C${l - (l - x0) * k} ${y1} ${x0} ${mid + (y1 - mid) * k} ${x0} ${mid}
    C${x0} ${mid - (mid - y0) * k} ${l - (l - x0) * k} ${y0} ${l} ${y0}Z`
}

// Only immediate horizontally adjacent pills and the closest edge-sharing
// pill above/below are eligible. No radius-based influence on distant items.
function directNeighbors(box, boxes) {
  const sameRow = boxes.filter(b => b !== box && Math.abs(b.y - box.y) < 5)
  const left = sameRow.filter(b => b.right <= box.left + 2).sort((a, b) => b.right - a.right)[0]
  const right = sameRow.filter(b => b.left >= box.right - 2).sort((a, b) => a.left - b.left)[0]
  const contacts = []
  if (left && box.left - left.right < 27) contacts.push({ box: left, dir: 'left', gap: box.left - left.right })
  if (right && right.left - box.right < 27) contacts.push({ box: right, dir: 'right', gap: right.left - box.right })
  for (const dir of ['up', 'down']) {
    const candidates = boxes.filter(b => b !== box && overlap(b.left, b.right, box.left, box.right) > 9)
      .map(b => ({ box: b, dir, gap: dir === 'up' ? box.top - b.bottom : b.top - box.bottom }))
      .filter(b => b.gap >= -2 && b.gap < 27)
      .sort((a, b) => a.gap - b.gap || Math.abs(a.box.x - box.x) - Math.abs(b.box.x - box.x))
    if (candidates.length) contacts.push(candidates[0])
  }
  return contacts
}

function currentEdges(box) {
  const [dx, dy, left, right, top, bottom] = box.values
  return { left: box.left + dx - left, right: box.right + dx + right, top: box.top + dy - top, bottom: box.bottom + dy + bottom, x: box.x + dx, y: box.y + dy }
}

// A curved liquid neck joins only the strongest immediate contact. It sits
// behind both capsules, so neither the words nor outlines are ever blurred.
function bridgePath(a, b, dir, strength) {
  const horizontal = dir === 'left' || dir === 'right'
  const sign = dir === 'left' || dir === 'up' ? -1 : 1
  const cross = horizontal
    ? (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2
    : (Math.max(a.left, b.left) + Math.min(a.right, b.right)) / 2
  const start = horizontal ? (sign > 0 ? a.right - 3 : a.left + 3) : (sign > 0 ? a.bottom - 3 : a.top + 3)
  const end = horizontal ? (sign > 0 ? b.left + 3 : b.right - 3) : (sign > 0 ? b.top + 3 : b.bottom - 3)
  const distance = Math.abs(end - start)
  if (distance < 1 || distance > 40 || strength < .04) return ''
  const mid = (start + end) / 2, width = 9 * strength + 1, neck = 2.8 * strength
  const p = (along, across) => horizontal ? `${along} ${across}` : `${across} ${along}`
  return `M${p(start, cross-width)} C${p(mid, cross-width)} ${p(mid, cross-neck)} ${p(end, cross-width*.8)}
    L${p(end, cross+width*.8)} C${p(mid, cross+neck)} ${p(mid, cross+width)} ${p(start, cross+width)}Z`
}

export default function Skills() {
  const { isDarkMode } = useTheme()
  const cloudRef = useRef(null)
  const bridgeRef = useRef(null)
  const legendRef = useRef(null)

  useEffect(() => {
    const cloud = cloudRef.current
    const bridgeSvg = bridgeRef.current
    const bridge = bridgeSvg.querySelector('path')
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pills = [...cloud.querySelectorAll('[data-skill-pill]')]
    const states = pills.map(pill => ({ pill, shape: pill.querySelector('svg'), path: pill.querySelector('path'), values: [...rest], target: [...rest], run: null }))
    let boxes = [], frame = 0, active = null, primary = null

    function clearPose(box) {
      box.values = [...rest]
      box.target = [...rest]
      box.run = null
      box.pill.removeAttribute('data-liquid')
      box.pill.removeAttribute('data-neighbor')
      box.pill.style.removeProperty('translate')
    }

    function measure() {
      cancelAnimationFrame(frame)
      frame = 0
      active = primary = null
      clearGroup()
      bridge.removeAttribute('d')
      boxes = states.map(box => {
        clearPose(box)
        const { offsetLeft: left, offsetTop: top, offsetWidth: w, offsetHeight: h } = box.pill
        Object.assign(box, { left, top, w, h, right: left+w, bottom: top+h, x: left+w/2, y: top+h/2 })
        box.shape.setAttribute('viewBox', `0 0 ${w} ${h}`)
        box.path.setAttribute('d', pillPath(w, h, rest))
        return box
      })
      bridgeSvg.setAttribute('viewBox', `0 0 ${cloud.clientWidth} ${cloud.clientHeight}`)
    }

    function clearGroup() {
      cloud.removeAttribute('data-active-group')
      legendRef.current.removeAttribute('data-active-group')
      for (const pill of pills) {
        pill.removeAttribute('data-active')
        pill.removeAttribute('data-match')
        pill.removeAttribute('data-muted')
      }
    }

    function focusGroup(box) {
      if (!box) { clearGroup(); return }
      const group = box.pill.dataset.group
      cloud.dataset.activeGroup = group
      legendRef.current.dataset.activeGroup = group
      for (const pill of pills) {
        pill.toggleAttribute('data-active', pill === box.pill)
        pill.toggleAttribute('data-match', pill.dataset.group === group)
        pill.toggleAttribute('data-muted', pill.dataset.group !== group)
      }
    }

    function retarget(box, target, time) {
      if (near(target, box.target)) return
      box.target = target
      box.run = { from: [...box.values], start: time,
        generator: spring({ keyframes: [0, 1], stiffness: 360, damping: 17, mass: .8, restDelta: .002, restSpeed: .02 }) }
    }

    function render(time) {
      frame = 0
      let moving = false
      for (const box of boxes) {
        if (box.run) {
          const step = box.run.generator.next(Math.max(0, time - box.run.start))
          const progress = step.done ? 1 : step.value
          box.values = box.run.from.map((v, i) => v + (box.target[i] - v) * progress)
          if (step.done) box.run = null
          else moving = true
        }
        if (!box.run && near(box.values, rest) && near(box.target, rest)) {
          if (box.pill.hasAttribute('data-liquid')) clearPose(box)
          continue
        }
        box.pill.setAttribute('data-liquid', '')
        box.pill.style.translate = `${box.values[0]}px ${box.values[1]}px`
        box.path.setAttribute('d', pillPath(box.w, box.h, box.values))
      }
      if (active && primary && !reduce.matches) {
        const force = clamp(Math.abs(active.values[sideIndex[primary.dir]]) / 17, 0, 1)
        bridge.setAttribute('d', bridgePath(currentEdges(active), currentEdges(primary.box), primary.dir, force))
        bridge.style.opacity = String(force * .88)
      } else bridge.removeAttribute('d')
      if (moving) frame = requestAnimationFrame(render)
    }

    function select(next, contact) {
      if (active === next && primary?.box === contact?.box && primary?.dir === contact?.dir) return
      active = next
      primary = contact
      focusGroup(active)
      const targets = new Map()
      for (const box of boxes) box.pill.removeAttribute('data-neighbor')
      if (active && !reduce.matches) {
        const shape = [0, 0, 4, 4, 3, 3]
        if (primary) shape[sideIndex[primary.dir]] = 17
        targets.set(active, shape)
        for (const neighbor of directNeighbors(active, boxes)) {
          const strong = neighbor.box === primary?.box
          const power = strong ? 1 : .32
          const v = [0, 0, 0, 0, 0, 0]
          if (neighbor.dir === 'left') v[0] = -12 * power
          if (neighbor.dir === 'right') v[0] = 12 * power
          if (neighbor.dir === 'up') v[1] = -9 * power
          if (neighbor.dir === 'down') v[1] = 9 * power
          v[sideIndex[opposite[neighbor.dir]]] = -7 * power
          v[sideIndex[neighbor.dir]] = 4 * power
          if (neighbor.dir === 'left' || neighbor.dir === 'right') { v[4] = 3*power; v[5] = 3*power }
          else { v[2] = 5*power; v[3] = 5*power }
          targets.set(neighbor.box, v)
          neighbor.box.pill.dataset.neighbor = strong ? 'primary' : 'adjacent'
        }
        bridge.style.fill = getComputedStyle(active.pill).getPropertyValue('--skill-tone').trim()
      }
      const now = performance.now()
      for (const box of boxes) retarget(box, targets.get(box) ?? [...rest], now)
      if (!frame) frame = requestAnimationFrame(render)
    }

    // A hover may end without a mousemove (scrolling, losing window focus,
    // entering a gap, leaving Chrome). Restore every visual channel immediately.
    function resetHover() {
      if (!active && !frame && !cloud.hasAttribute('data-active-group')) return
      cancelAnimationFrame(frame)
      frame = 0
      active = primary = null
      clearGroup()
      bridge.removeAttribute('d')
      bridge.style.opacity = '0'
      for (const box of boxes) clearPose(box)
    }

    function move(event) {
      if (!hover.matches || event.pointerType !== 'mouse') { resetHover(); return }
      if (!boxes.length) measure()
      const hit = event.target.closest?.('[data-skill-pill]')
      const next = boxes.find(b => b.pill === hit)
      if (!next) { resetHover(); return }
      const bounds = cloud.getBoundingClientRect(), x = event.clientX - bounds.left, y = event.clientY - bounds.top
      if (reduce.matches) { select(next, null); return }
      const contacts = directNeighbors(next, boxes)
      const vx = (x-next.x)/(next.w/2), vy = (y-next.y)/(next.h/2)
      const preferred = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'left' : 'right') : (vy < 0 ? 'up' : 'down')
      const chosen = contacts.find(c => c.dir === preferred) ?? contacts.sort((a,b) => a.gap - b.gap)[0]
      select(next, chosen)
    }

    function outside(event) {
      if (active && (!event.target.closest?.('[data-skill-pill]') || !cloud.contains(event.target))) resetHover()
    }

    function pointerOut(event) {
      if (!(event.relatedTarget instanceof Element) || !cloud.contains(event.relatedTarget) || !event.relatedTarget.closest('[data-skill-pill]')) resetHover()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(cloud)
    for (const pill of pills) resize.observe(pill)
    measure()
    cloud.addEventListener('pointermove', move, { passive: true })
    cloud.addEventListener('pointerleave', resetHover)
    cloud.addEventListener('pointerout', pointerOut)
    document.addEventListener('pointermove', outside, { passive: true, capture: true })
    document.addEventListener('pointerout', pointerOut)
    document.addEventListener('visibilitychange', resetHover)
    window.addEventListener('blur', resetHover)
    window.addEventListener('scroll', resetHover, { passive: true, capture: true })
    window.addEventListener('pointercancel', resetHover)
    reduce.addEventListener('change', measure)
    hover.addEventListener('change', measure)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      cloud.removeEventListener('pointermove', move)
      cloud.removeEventListener('pointerleave', resetHover)
      cloud.removeEventListener('pointerout', pointerOut)
      document.removeEventListener('pointermove', outside, true)
      document.removeEventListener('pointerout', pointerOut)
      document.removeEventListener('visibilitychange', resetHover)
      window.removeEventListener('blur', resetHover)
      window.removeEventListener('scroll', resetHover, true)
      window.removeEventListener('pointercancel', resetHover)
      reduce.removeEventListener('change', measure)
      hover.removeEventListener('change', measure)
      clearGroup()
      for (const box of boxes) clearPose(box)
    }
  }, [])

  return (
    <section id="Skills" className="portfolio-canvas interaction-section skills-section" data-theme={isDarkMode ? 'dark' : 'light'}>
      <header className="interaction-heading">
        <div>
          <span className="project-board-index">✳ 03 / TOOLKIT</span>
          <h2 className="project-board-title">Skills <em>I build with.</em></h2>
        </div>
        <span className="interaction-tip" aria-hidden="true"><span className="tip-cursor">↗</span> Hover to reveal the group</span>
      </header>
      <div className="skill-cloud-wrap">
        <svg className="skill-liquid-bridge" ref={bridgeRef} aria-hidden="true"><path/></svg>
        <ul className="skill-cloud" ref={cloudRef} aria-label="Technical skills">
          {skills.map(([skill, group, filled]) =>
            <li key={skill} data-skill-pill data-group={group} aria-label={`${skill}, ${groupNames[group]}`} className={`skill-pill${filled ? ' skill-pill-filled' : ''}`}>
              <svg className="skill-jelly-shape" aria-hidden="true" preserveAspectRatio="none"><path/></svg>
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

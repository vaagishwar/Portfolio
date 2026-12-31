import { useEffect, useRef, useSyncExternalStore } from 'react'
import cursor from '../assets/optimized/cursor.svg'

const query = '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function subscribe(onChange) {
  const media = window.matchMedia(query)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

const getSnapshot = () => window.matchMedia(query).matches

export default function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false)
  const cursorRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const image = cursorRef.current
    const root = document.documentElement
    let frame = 0
    let x = 0
    let y = 0

    const hide = () => {
      cancelAnimationFrame(frame)
      frame = 0
      root.classList.remove('custom-cursor-active')
    }

    const move = (event) => {
      if (event.pointerType !== 'mouse' || !image.complete || !image.naturalWidth) {
        hide()
        return
      }
      x = event.clientX
      y = event.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        image.style.transform = `translate3d(${x}px, ${y}px, 0)`
        root.classList.add('custom-cursor-active')
        frame = 0
      })
    }

    window.addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)

    return () => {
      window.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      hide()
    }
  }, [enabled])

  return enabled ? (
    <img ref={cursorRef} className="custom-cursor" src={cursor} alt="" aria-hidden="true"
      width={70} height={45} decoding="async" />
  ) : null
}

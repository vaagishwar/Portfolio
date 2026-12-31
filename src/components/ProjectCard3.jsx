import { useEffect, useRef } from 'react'
import ff from '../assets/optimized/ff.webp'
import tt from '../assets/optimized/tt.webp'
import nm from '../assets/optimized/nm.webp'
import sc from '../assets/optimized/sc.webp'
import arrow from '../assets/arrow.png'
import arrowlight from '../assets/arrowlight.png'
import { useTheme } from '../context/themeContext'

const previews = {
  tt: { src: tt, height: 426 },
  ff: { src: ff, height: 443 },
  nm: { src: nm, height: 485 },
  sc: { src: sc, height: 450 },
}

const ProjectCard3 = ({ title, p, img, link }) => {
  const { isDarkMode } = useTheme()
  const cardRef = useRef(null)
  const preview = previews[img] ?? previews.ff

  useEffect(() => {
    const card = cardRef.current
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      card.classList.add('project-enter')
      observer.disconnect()
    }, { threshold: 0.2 })
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  const redirect = (event) => {
    if (!window.confirm(`Proceed to open ${title} project in new tab?`)) {
      event.preventDefault()
    }
  }

  return (
    <a ref={cardRef} href={link} target="_blank" rel="noopener noreferrer"
      className={isDarkMode?"flex mt-5 sm:active:bg-white/20 sm:bg-white/0 active:bg-white/17 bg-white/10 sm:hover:bg-white/10 rounded-2xl p-2":"flex mt-5 sm:active:bg-black/9 sm:bg-black/0 active:bg-black/8 bg-black/5 sm:hover:bg-black/5 rounded-2xl p-2"}
      onClick={redirect}>
      <div className="flex flex-col">
        <img src={preview.src} alt={`${title} preview`} width={800} height={preview.height}
          loading="lazy" decoding="async" className="border-mist-300 border transition-transform ease-in-out w-100 h-auto object-cover sm:h-60 [corner-shape:squircle] rounded-4xl" />
        <div className={isDarkMode?"lg:hidden bottom-0 p-3 m-px rounded-4xl [corner-shape:squircle]":'lg:hidden bottom-0 p-3 m-px text-black rounded-4xl [corner-shape:squircle]'}>
          <h1 className={isDarkMode?'text-xl font-medium text-white':'text-xl font-medium'}>{title}</h1>
          <div className="flex justify-between">
            <p className={isDarkMode?'text-[14px] md:text-sm w-65 text-mist-300':'text-[14px] md:text-sm w-65'}>{p}</p>
            <img src={!isDarkMode?arrow:arrowlight} alt="" width={20} height={20} className="relative size-5 mt-auto right-0 bottom-0" />
          </div>
        </div>
      </div>

      <div className={isDarkMode?'text-white hidden lg:flex flex-col p-3 ms-3 w-sm gap-4 relative':'hidden lg:flex flex-col p-3 ms-3 w-sm gap-4 relative'}>
        <h1 className="text-2xl font-medium mt-3">{title}</h1>
        <p className={isDarkMode?'text-mist-300 mt-4':'text-mist-800 mt-4'}>{p}</p>
        <img src={!isDarkMode?arrow:arrowlight} alt="" width={32} height={32} className="size-8 ms-auto mt-auto" />
      </div>
    </a>
  )
}

export default ProjectCard3

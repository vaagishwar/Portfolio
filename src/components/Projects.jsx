import { useLayoutEffect, useRef } from 'react'
import ProjectCard3 from './ProjectCard3'
import { useTheme } from '../context/themeContext'
const Projects = () => {

    const { isDarkMode } = useTheme()
    const sectionRef = useRef(null)

    useLayoutEffect(() => {
      if (!('IntersectionObserver' in window) ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const cards = [...sectionRef.current.querySelectorAll('[data-project-card]')]
      cards.forEach(card => { card.dataset.projectReveal = 'pending' })
      let nextStart = 0

      // Stagger cards that enter together in visual reading order. Replaying is
      // allowed only after a card fully leaves the viewport, avoiding edge flicker.
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            entry.target.dataset.projectReveal = 'pending'
          }
        }
        const entering = entries
          .filter(entry => entry.intersectionRatio >= 0.2 &&
            entry.target.dataset.projectReveal === 'pending')
          .sort((a, b) => {
            const rowDifference = a.boundingClientRect.top - b.boundingClientRect.top
            return Math.abs(rowDifference) < 24
              ? a.boundingClientRect.left - b.boundingClientRect.left
              : rowDifference
          })

        const now = performance.now()
        for (const entry of entering) {
          nextStart = Math.max(now, nextStart)
          entry.target.style.setProperty('--project-delay', `${Math.round(nextStart - now)}ms`)
          entry.target.dataset.projectReveal = 'entering'
          nextStart += 180
        }
      }, { threshold: [0, 0.2] })

      cards.forEach(card => observer.observe(card))
      return () => {
        observer.disconnect()
        cards.forEach(card => {
          delete card.dataset.projectReveal
          card.style.removeProperty('--project-delay')
        })
      }
    }, [])



  return (
    <>
      <div ref={sectionRef} className='mx-10' id='Projects'>
        <div className="py-25"> <h1 className={isDarkMode?"relative z-10 text-white text-center md:text-4xl text-2xl":"relative z-10 text-center md:text-4xl text-2xl"} >PROJECTS</h1></div>
        <div className="flex gap-4 flex-wrap justify-evenly">



          <div className=''>
            <ProjectCard3 img='tt' link='https://timetabletimer.web.app' title='Timetable Management' p='A productive login based timetable which highlights ongoing period respective to their classes' />
          <ProjectCard3 img='ff' link='https://friendshipquiz.live' title='Friendship Quiz' p='A Friendship quizzes and sharable Links which include personal questions, score tracking.' />

          </div>
          <div className="">

          <ProjectCard3 img='nm' link='https://nlc-project.vercel.app/admin' title='E-Notice Management' p='A Notice board management application focuses CRUD notices on webpages using Node.js.' />
          <ProjectCard3 img='sc' link='https://github.com/vaagishwar/SiteComments' title='SiteComments' p='A Chrome Extension that enables users to Like and comment on any website you visit' />

          </div>
        </div>
      </div>
    </>
  )
}

export default Projects
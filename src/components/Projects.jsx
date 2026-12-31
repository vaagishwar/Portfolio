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
    <section ref={sectionRef} id="Projects" className="portfolio-canvas project-board" data-theme={isDarkMode ? 'dark' : 'light'}>
      <header className="project-board-heading">
        <div>
          <div className="project-board-index"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M5 8h6M8 5v6" stroke="currentColor" strokeWidth="1.5"/></svg>02 / SELECTED WORK</div>
          <h2 className="project-board-title">Projects <em>I've built.</em></h2>
        </div>
        <span className="board-sticker" aria-hidden="true">✦ 04 projects</span>
      </header>
      <div className="project-grid">
        <ProjectCard3 img="tt" number="01" label="WEB APP" color="yellow" link="https://timetabletimer.web.app" title="Timetable Management" p="A productive login based timetable which highlights ongoing period respective to their classes" />
        <ProjectCard3 img="ff" number="02" label="QUIZ APP" color="blue" link="https://friendshipquiz.live" title="Friendship Quiz" p="A Friendship quizzes and sharable Links which include personal questions, score tracking." />
        <ProjectCard3 img="nm" number="03" label="NODE.JS" color="purple" link="https://nlc-project.vercel.app/admin" title="E-Notice Management" p="A Notice board management application focuses CRUD notices on webpages using Node.js." />
        <ProjectCard3 img="sc" number="04" label="EXTENSION" color="green" link="https://github.com/vaagishwar/SiteComments" title="SiteComments" p="A Chrome Extension that enables users to Like and comment on any website you visit" />
      </div>
    </section>
  )
}

export default Projects

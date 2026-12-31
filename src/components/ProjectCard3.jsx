import ff from '../assets/optimized/ff.webp'
import tt from '../assets/optimized/tt.webp'
import nm from '../assets/optimized/nm.webp'
import sc from '../assets/optimized/sc.webp'

const previews = {
  tt: { src: tt, height: 426 },
  ff: { src: ff, height: 443 },
  nm: { src: nm, height: 485 },
  sc: { src: sc, height: 450 },
}

const ProjectCard3 = ({ title, p, img, link, number, label, color }) => {
  const preview = previews[img] ?? previews.ff

  const redirect = (event) => {
    if (!window.confirm(`Proceed to open ${title} project in new tab?`)) {
      event.preventDefault()
    }
  }

  return (
    <a data-project-card className="project-tile" href={link} target="_blank" rel="noopener noreferrer" onClick={redirect}>
      <div className="project-visual">
        <img src={preview.src} alt={`${title} preview`} width={800} height={preview.height} loading="lazy" decoding="async"/>
        <span className="project-tag" aria-hidden="true" data-color={color}>{number} · {label}</span>
      </div>
      <div className="project-copy">
        <h3>{title}</h3>
        <p>{p}</p>
        <span className="project-open">View project <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
      </div>
    </a>
  )
}

export default ProjectCard3

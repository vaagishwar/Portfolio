import { useTheme } from '../context/themeContext.jsx'

const skills = [
  ['React.js', 'frontend', true], ['Java', 'languages', true], ['MongoDB', 'tools', true], ['REST APIs', 'backend'],
  ['Python', 'languages'], ['Tailwind CSS', 'frontend', true], ['Node.js', 'backend', true], ['SQL', 'languages'],
  ['GitHub', 'tools', true], ['CSS3', 'frontend'], ['JWT', 'backend'], ['JavaScript', 'languages', true],
  ['MySQL', 'tools'], ['Express.js', 'backend'], ['HTML5', 'frontend'], ['Firebase Authentication', 'backend', true],
  ['Postman', 'tools'], ['Axios', 'frontend'], ['Cloud Firestore', 'backend'], ['Git', 'tools'],
  ['Bootstrap', 'frontend'], ['Firebase Hosting', 'tools'],
]
const groupNames = { languages: 'Programming languages', frontend: 'Frontend', backend: 'Backend', tools: 'Databases & tools' }

export default function Skills() {
  const { isDarkMode } = useTheme()
  return (
    <section id="Skills" className="portfolio-canvas interaction-section skills-section" data-theme={isDarkMode ? 'dark' : 'light'}>
      <header className="interaction-heading">
        <div>
          <span className="project-board-index">✳ 03 / TOOLKIT</span>
          <h2 className="project-board-title">Skills <em>I build with.</em></h2>
        </div>
      </header>
      <div className="skill-cloud-wrap">
        <ul className="skill-cloud" aria-label="Technical skills">
          {skills.map(([skill, group, filled]) =>
            <li key={skill} data-skill-pill data-group={group} aria-label={`${skill}, ${groupNames[group]}`} className={`skill-pill${filled ? ' skill-pill-filled' : ''}`}>
              <span className="skill-label">{skill}</span>
            </li>
          )}
        </ul>
      </div>
      <div className="skill-legend" aria-hidden="true">
        {Object.entries(groupNames).map(([group, label]) => <span data-legend-group={group} key={group}><i data-group={group}/>{label}</span>)}
      </div>
    </section>
  )
}

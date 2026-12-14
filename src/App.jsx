import { useState } from 'react'
import { profile, projects, experience, skills } from './data.js'

function Project({ project, open, onToggle }) {
  const panelId = `project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <li className={`project${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="project-row"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="project-name">{project.name}</span>
        <span className="project-summary">{project.summary}</span>
        <span className="project-meta">
          {project.when ? `${project.role}, ${project.when}` : project.role}
        </span>
        <span className="project-icon" aria-hidden="true" />
      </button>
      <div className="project-panel" id={panelId} role="region" aria-label={project.name}>
        <div className="project-panel-inner">
          <ul className="project-details">
            {project.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="project-stack">{project.stack.join(', ')}</p>
          {project.href && (
            <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
              Visit {project.href.replace(/^https?:\/\//, '')}
            </a>
          )}
        </div>
      </div>
    </li>
  )
}

export default function App() {
  const [openProject, setOpenProject] = useState(null)
  const year = new Date().getFullYear()

  return (
    <div className="page">
      <header className="intro">
        <h1 className="name">{profile.name}</h1>
        <p className="lede">
          Software engineering student at Cardiff University. I build products with AI, ran a
          student startup, and worked my way up from pot washer to chef.
        </p>
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          {profile.status}
        </p>
      </header>

      <main>
        <section className="block" aria-labelledby="work-heading">
          <h2 id="work-heading">Work</h2>
          <ul className="projects">
            {projects.map((p) => (
              <Project
                key={p.name}
                project={p}
                open={openProject === p.name}
                onToggle={() => setOpenProject(openProject === p.name ? null : p.name)}
              />
            ))}
          </ul>
        </section>

        <section className="block" aria-labelledby="exp-heading">
          <h2 id="exp-heading">Experience</h2>
          <ul className="timeline">
            {experience.map((e) => (
              <li key={e.place} className="timeline-item">
                <span className="timeline-when">{e.when}</span>
                <div>
                  <p className="timeline-role">
                    {e.role}, {e.place}
                  </p>
                  <p className="timeline-note">{e.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="block" aria-labelledby="tools-heading">
          <h2 id="tools-heading">Tools I use</h2>
          <p className="skills">{skills.join(', ')}</p>
        </section>

        <section className="block contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Get in touch</h2>
          <p className="contact-line">
            The quickest way to reach me is <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <ul className="links">
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>
          {profile.location}, {year}. Built with React and Vite, tested and deployed with GitHub Actions.
        </p>
      </footer>
    </div>
  )
}

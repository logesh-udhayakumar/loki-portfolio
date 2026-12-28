import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { projects } from '../data/content';

const ProjectCard = ({ project }) => (
  <article className="glass info-card project-card">
    <div className="project-summary">
      <img src={project.image} alt={project.alt} width="960" height="407" />
      <h2>{project.title}</h2>
      <p>{project.desc}</p>
      <ul className="tag-list">
        {project.tech.map((item) => (
          <li key={item} className="tag" style={{ color: project.color }}>{item}</li>
        ))}
      </ul>
      <div className="project-links">
        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} style={{ color: project.color }}>
          <ExternalLink size={20} /> Live Demo
        </a>
        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}>
          <FaGithub size={20} /> Code
        </a>
        <span>{project.note}</span>
      </div>
    </div>
    <dl className="project-story">
      {project.story.map(([label, text]) => (
        <div key={label}>
          <dt style={{ color: project.color }}>{label}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  </article>
);

const Projects = () => (
  <PageWrapper>
    <div className="page-center">
      <h1 className="section-title">
        Personal <span style={{ color: 'var(--color-secondary)' }}>Projects</span>
      </h1>
      <div className="project-list">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </div>

    <style>{`
      .project-list { display: flex; flex-direction: column; gap: 28px; }
      .project-card {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
        gap: 24px 36px;
      }
      .project-summary, .project-story { display: flex; flex-direction: column; gap: 16px; }
      .project-story dt { font-weight: 600; margin-bottom: 2px; }
      .project-story dd { color: var(--color-text-secondary); }
      .project-card img {
        width: 100%;
        height: auto;
        border-radius: 10px;
        border: 1px solid var(--color-border);
      }
      .project-links {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 18px;
        padding-top: 15px;
        border-top: 1px solid var(--color-border);
        font-size: 0.9rem;
        color: var(--color-text-secondary);
      }
      .project-links a { display: flex; align-items: center; gap: 6px; font-weight: 500; padding: 6px 0; }
      .project-links a:hover { text-decoration: underline; }
      .project-links span { font-size: 0.8rem; }
    `}</style>
  </PageWrapper>
);

export default Projects;

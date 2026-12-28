import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { experience } from '../data/content';

const Experience = () => (
  <PageWrapper>
    <div className="page-center">
      <h1 className="section-title" style={{ marginBottom: '1.5rem' }}>
        Work <span className="text-gradient-primary">Experience</span>
      </h1>

      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.4rem' }}>Software Engineer, Farms.io</h2>
        <p style={{ color: 'var(--color-primary-text)', fontWeight: 500 }}>Chennai · June 2022 – Present</p>
        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '640px', margin: '10px auto 0' }}>
          Full-stack engineer on a production agri-tech SaaS platform, building features across
          backend services, databases and React frontends.
        </p>
      </div>

      <div className="card-grid card-grid-wide">
        {experience.map(({ title, points, tech }) => (
          <section key={title} className="glass info-card">
            <h3>{title}</h3>
            <ul className="point-list">
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <ul className="tag-list">
              {tech.map((item) => <li key={item} className="tag">{item}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  </PageWrapper>
);

export default Experience;

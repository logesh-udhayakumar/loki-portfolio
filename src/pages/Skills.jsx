import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { skills } from '../data/content';

const Skills = () => (
  <PageWrapper>
    <div className="page-center">
      <h1 className="section-title">
        My <span className="text-gradient-primary">Skills</span>
      </h1>

      <div className="card-grid">
        {skills.map(({ category, items }) => (
          <section key={category} className="glass info-card">
            <h2>{category}</h2>
            <ul className="tag-list">
              {items.map((item) => <li key={item} className="tag tag-lg">{item}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  </PageWrapper>
);

export default Skills;

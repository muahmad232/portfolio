import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { skills, allProjects, engineeringStages, capabilityGroups } from '../data';
import './Skills.css';
import ScrollReveal from './ScrollReveal';

const Skills = () => {
  const [activeStage, setActiveStage] = useState(engineeringStages[0].id);
  const stage = engineeringStages.find(item => item.id === activeStage);
  const example = allProjects.find(project => project.id === stage.projectId);

  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="skills__container">
        <ScrollReveal className="skills__header">
          <p className="section-label">How I work</p>
          <h2 className="skills__title" id="skills-title">From data to <span className="serif">deployment.</span></h2>
          <p className="skills__subtitle">Intelligence is only useful when it reaches people. I build across the layers that get it there.</p>
        </ScrollReveal>
        <ScrollReveal className="workflow">
          <div className="workflow__heading">
            <span className="mono">A CONNECTED PRACTICE</span>
            <span>Select a stage to explore</span>
          </div>
          <ol className="workflow__stages" aria-label="Data to deployment stages">
            {engineeringStages.map((item, index) => (
              <li key={item.id}>
                <button type="button" className={`workflow__stage ${activeStage === item.id ? 'workflow__stage--active' : ''}`}
                  aria-pressed={activeStage === item.id} aria-controls="workflow-detail" onClick={() => setActiveStage(item.id)}>
                  <span className="workflow__number mono" aria-hidden="true">0{index + 1}</span>
                  <span className="workflow__node" aria-hidden="true" />
                  <span className="workflow__label">{item.label}</span>
                  <span className="workflow__verb">{item.verb}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="workflow__detail" id="workflow-detail" aria-live="polite" aria-atomic="true">
            <div><h3>{stage.verb}</h3><p>{stage.description}</p></div>
            <div className="workflow__evidence">
              <p className="mono">{stage.tools.join(' / ')}</p>
              <Link to={`/projects#${example.id}`}>Explore {example.title} <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </ScrollReveal>
        <div className="capabilities">
          {capabilityGroups.map((group, index) => (
            <ScrollReveal key={group.id} delay={index * 80}>
            <article className="capability">
              <span className="capability__index mono">0{index + 1} / CAPABILITIES</span>
              <h3>{group.title}</h3><p>{group.description}</p>
              <ul className="capability__tools" aria-label={`${group.title} technologies`}>
                {skills[group.id].map(skill => <li key={skill.name}>{skill.name}</li>)}
              </ul>
              <div className="capability__proof">
                <span className="mono">IN PRACTICE</span>
                {group.projectIds.map(id => {
                  const project = allProjects.find(item => item.id === id);
                  return <Link key={id} to={`/projects#${id}`}>{project.title} <span aria-hidden="true">↗</span></Link>;
                })}
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;

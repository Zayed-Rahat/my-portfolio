import React from 'react';
import Tittle from '../Components/Tittle';
import ImageSection from '../Components/ImageSection';
import SkillsSection from '../Components/SkillsSection';

// Skills grouped from CV
const skillGroups = [
  {
    group: 'Languages',
    skills: [
      { skill: 'JavaScript / TypeScript', progress: '85%', width: '85%' },
      { skill: 'Python',                  progress: '82%', width: '82%' },
      { skill: 'C / C++',                 progress: '80%', width: '80%' },
      { skill: 'Java',                    progress: '75%', width: '75%' },
      { skill: 'Solidity',                progress: '72%', width: '72%' },
      { skill: 'SQL / PHP',               progress: '75%', width: '75%' },
    ],
  },
  {
    group: 'Frameworks & Libraries',
    skills: [
      { skill: 'React.js / Next.js',      progress: '85%', width: '85%' },
      { skill: 'Spring Boot',             progress: '75%', width: '75%' },
      { skill: 'Django / NestJS',         progress: '80%', width: '80%' },
      { skill: 'Flutter',                 progress: '60%', width: '60%' },
    ],
  },
  {
    group: 'Databases & Blockchain',
    skills: [
      { skill: 'PostgreSQL / MySQL',      progress: '76%', width: '76%' },
      { skill: 'MongoDB',                 progress: '70%', width: '70%' },
      { skill: 'Ethereum / Hardhat',      progress: '70%', width: '70%' },
      { skill: 'Machine Learning / AI',   progress: '68%', width: '68%' },
    ],
  },
  {
    group: 'Core CS & Tools',
    skills: [
      { skill: 'Data Structure & Algorithm', progress: '85%', width: '85%' },
      { skill: 'HTML & CSS / SCSS',          progress: '90%', width: '90%' },
      { skill: 'REST API Design',            progress: '85%', width: '85%' },
      { skill: 'Git / GitHub',               progress: '85%', width: '85%' },
    ],
  },
];

function AboutPage() {
  return (
    <div className="AboutPage">
      <Tittle title="About Me" />
      <ImageSection />

      {skillGroups.map(({ group, skills }) => (
        <React.Fragment key={group}>
          <div className="title-section">
            <Tittle title={group} />
          </div>
          <div className="skillsContainer">
            {skills.map(({ skill, progress, width }) => (
              <SkillsSection
                key={skill}
                skill={skill}
                progress={progress}
                width={width}
              />
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

export default AboutPage;

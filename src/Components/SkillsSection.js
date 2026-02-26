import React from 'react';

function SkillsSection({ skill, progress, width }) {
  return (
    <div className="SkillsSection">
      <div className="skills-container">
        <div className="skill-header">
          <span className="skill-title">{skill}</span>
          <span className="skill-percent">{progress}</span>
        </div>
        <div className="skill-track">
          <div
            className="skill-fill"
            style={{ width }}
          />
        </div>
      </div>
    </div>
  );
}

export default SkillsSection;

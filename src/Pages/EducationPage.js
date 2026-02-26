import React from 'react';
import Tittle from '../Components/Tittle';
import allEdus from '../Components/allEdus';

function EducationPage() {
  return (
    <div className="EducationPage">
      <div className="b-title">
        <Tittle title="Education" />
      </div>

      <div className="timeline">
        {allEdus.map((edu, index) => (
          <div
            className={`timeline-item ${index % 2 !== 0 ? 'right' : ''}`}
            key={edu.id}
          >
            <div className="timeline-content">
              <span className="timeline-period">
                {edu.start} — {edu.end}
              </span>
              <div className="timeline-logo-row">
                <img src={edu.image} alt={edu.title} />
                <h3 className="timeline-degree">{edu.sub}</h3>
              </div>
              <a
                href={edu.link}
                className="timeline-school"
                target="_blank"
                rel="noreferrer"
              >
                {edu.title} ↗
              </a>
              {edu.extra && (
                <p className="timeline-thesis">{edu.extra}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EducationPage;

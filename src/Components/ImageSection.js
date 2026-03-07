import React from 'react';
import about from '../img/about.jpg';

const details = [
  { label: 'Full Name',    value: 'Ahammed Zayed Uddin Rahat' },
  { label: 'Degree',       value: 'B.Sc. CSE — CUET (2019–2024)' },
  { label: 'Current Role', value: 'Software Engineer @ Chittagong Port Authority' },
  { label: 'Nationality',  value: 'Bangladeshi' },
  { label: 'Languages',    value: 'Bangla, English, Hindi' },
  { label: 'Address',      value: 'Chittagong, Bangladesh' },
  { label: 'Email',        value: 'zayedrahat088@gmail.com' },
];

function ImageSection() {
  return (
    <div className="ImageSection">
      <div className="img-wrapper">
        <img src={about} alt="Ahammed Zayed Uddin Rahat" />
      </div>

      <div className="about-info">
        <div className="about-details">
          {details.map(({ label, value }) => (
            <div className="detail-row" key={label}>
              <span className="detail-label">{label}</span>
              <span className="detail-value">{value}</span>
            </div>
          ))}
        </div>

        <a
          href="/CV__Rahat_.pdf"
          className="cv-btn"
          target="_blank"
          rel="noreferrer"
          download
        >
          ↓ Download CV
        </a>
      </div>
    </div>
  );
}

export default ImageSection;

import React, { useState } from 'react';
import Tittle from '../Components/Tittle';

const workExperience = [
  {
    id: 0,
    role: 'Software Engineer',
    company: 'Chittagong Port Authority (CPA), Chattogram',
    type: 'On-site',
    period: 'Mar 2026 — Present',
    current: true,
    points: [
      'Appointed as Software Engineer at the CPA site (Bandar Bhaban, Chattogram-4100).',
      'Working under the supervision of consultants from the Dept. of CSE, CUET.',
    ],
  },
  {
    id: 1,
    role: 'Software Engineer — Backend',
    company: 'DigidenIT, Chittagong',
    type: 'Hybrid',
    period: 'Jan 2025 — Feb 2026',
    current: false,
    points: [
      'Contributed to two products developing backend functionality using Java Spring Boot.',
      'Designed and implemented RESTful APIs and wrote optimized SQL queries for data retrieval.',
      'Built dynamic filtering and pagination with optimized JPA Specifications.',
      'Developed complex JPQL queries for aggregated financial data retrieval.',
    ],
  },
  {
    id: 2,
    role: 'Adjunct Lecturer',
    company: 'International Islamic University Chittagong (IIUC)',
    type: 'Teaching',
    period: 'Oct 2024 — Jan 2026',
    current: false,
    points: [
      'Taught undergraduate courses in the Department of Computer Science & Engineering.',
      'Covered core subjects and guided students through programming fundamentals and software engineering concepts.',
    ],
  },
  {
    id: 3,
    role: 'Intern — Software Development',
    company: 'Business Automation Ltd',
    type: 'Remote',
    period: 'Feb 2024 — Apr 2024',
    current: false,
    link: 'https://github.com/Zayed-Rahat',
    points: [
      'Completed 17 sessions and submitted 17 assignments, placing 1st out of 38 interns.',
      'Built a Point of Sales / Inventory Management System as the final project.',
    ],
  },
  // {
  //   id: 4,
  //   role: 'Industrial Attachment — ML Engineer',
  //   company: 'Upay — UCB Fintech Company Limited',
  //   type: 'On-site',
  //   period: 'Sep 2023 — Oct 2023',
  //   current: false,
  //   link: 'https://github.com/Zayed-Rahat',
  //   points: [
  //     'Developed a credit scoring system to determine Upay users\' loan eligibility using machine learning.',
  //     'Built an automated user interface to facilitate faster decision-making for stakeholders.',
  //   ],
  // },
];

const publications = [
  {
    id: 1,
    title:
      'Towards Decentralizing the Fashion Industry: A Blockchain-integrated System to Mitigate Dual Pricing of Branded Apparel',
    venue:
      'IEEE International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN 2025) — Rangpur Division, Bangladesh',
    status: 'published',
    statusLabel: 'Published',
    firstAuthor: true,
  },
  {
    id: 2,
    title:
      'Search, Watch, and Learn (SWL): An Advanced E-Learning Framework Integrating Multiple Models with Generative AI for Instant Video Generation',
    venue:
      'Taylor & Francis Journals — Submission ID: 251499890',
    status: 'under-review',
    statusLabel: 'Under Review',
    firstAuthor: false,
  },
];

const extracurricular = [
  {
    id: 1,
    role: 'Trainee — B-JET Program',
    company: 'Bangladesh-Japan ICT Engineers\' Training Program',
    type: 'Hybrid',
    period: 'Jun 2024 — Dec 2024',
    points: [
      'Collaborative program by North South University & University of Miyazaki, with JICA and BCC.',
      'Focused on Japanese culture, business practices, and JLPT preparation.',
    ],
  },
  {
    id: 2,
    role: 'Finalist — IT verse Hackathon',
    company: 'University of Dhaka',
    type: 'On-site',
    period: 'Nov 2023',
    points: [
      'Team ChainRescuer placed in the top 10 in this 24-hour hackathon.',
      'Built a blockchain-based NFT marketplace (OpenSea-like) from scratch.',
    ],
  },
  {
    id: 3,
    role: 'Trainee — Phitron.io, Fall 2022',
    company: 'Phitron',
    type: 'Remote',
    period: 'Aug 2022 — Dec 2023',
    points: [
      'Improved problem-solving skills and core programming fundamentals through the Phitron initiative.',
    ],
  },
];

function ExpCard({ item }) {
  return (
    <div className={`exp-card ${item.current ? 'current' : ''}`}>
      <div className="exp-header">
        <div className="exp-title-group">
          <p className="exp-role">{item.role}</p>
          <p className="exp-company">
            {item.company}
            {item.type && <span className="exp-type">{item.type}</span>}
          </p>
        </div>
        <div className="exp-meta">
          <p className="exp-period">{item.period}</p>
          {item.current && <span className="exp-badge-current">Active</span>}
        </div>
      </div>
      <ul className="exp-points">
        {item.points.map((pt, i) => (
          <li key={i}>{pt}</li>
        ))}
      </ul>
      {item.link && (
        <a href={item.link} target="_blank" rel="noreferrer" className="exp-link">
          View on GitHub ↗
        </a>
      )}
    </div>
  );
}

// Counting from Jan 2024
function getTotalExperience() {
  const start = new Date(2024, 0); // Jan 2024
  const now = new Date();
  const totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0) return `${months}m`;
  if (months === 0) return `${years} yr${years > 1 ? 's' : ''}`;
  return `${years} yr${years > 1 ? 's' : ''} ${months}m`;
}

const TABS = [
  { key: 'work', label: 'Work & Teaching' },
  { key: 'publications', label: 'Research & Publications' },
  { key: 'extra', label: 'Extracurricular' },
];

function ExperiencePage() {
  const [activeTab, setActiveTab] = useState('work');

  return (
    <div className="ExperiencePage">
      <div className="title">
        <Tittle title="Experience" />
      </div>

      <div className="exp-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`exp-tab-btn${activeTab === tab.key ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="exp-tab-content">
        {activeTab === 'work' && (
          <>
            <div className="exp-stats-bar">
              <span className="exp-stat">
                <span className="exp-stat-value">{getTotalExperience()}</span>
                <span className="exp-stat-label">Total Experience</span>
              </span>
              <span className="exp-stat">
                <span className="exp-stat-value">{workExperience.length}</span>
                <span className="exp-stat-label">Positions</span>
              </span>
              <span className="exp-stat">
                <span className="exp-stat-value">{workExperience.filter(i => i.current).length}</span>
                <span className="exp-stat-label">Active</span>
              </span>
            </div>
            <div className="exp-list">
              {workExperience.map((item) => (
                <ExpCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}

        {activeTab === 'publications' && (
          <div className="pub-list">
            {publications.map((pub) => (
              <div className="pub-card" key={pub.id}>
                <div className="pub-icon">📄</div>
                <div className="pub-body">
                  <p className="pub-title">{pub.title}</p>
                  <p className="pub-meta">{pub.venue}</p>
                  <div>
                    <span className={`pub-status ${pub.status}`}>
                      {pub.statusLabel}
                    </span>
                    {pub.firstAuthor && (
                      <span className="pub-status first-author">First Author</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'extra' && (
          <div className="exp-list">
            {extracurricular.map((item) => (
              <ExpCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ExperiencePage;

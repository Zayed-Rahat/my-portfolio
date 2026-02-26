import React from 'react';
import {
  faGithubSquare,
  faFacebookSquare,
  faLinkedin,
  faInstagramSquare,
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="HomePage">
      <div className="hero-bg-shape shape-1" />
      <div className="hero-bg-shape shape-2" />

      <header className="hero">
        <div className="hero-badge">Open to opportunities</div>

        <h1 className="hero-title">
          Hi, I'm
          <span className="hero-name">Rahat.</span>
        </h1>

        <p className="hero-subtitle">
          Software Engineer · Lecturer · Blockchain Researcher
        </p>

        <p className="hero-desc">
          B.Sc. CSE graduate from CUET with expertise in software engineering,
          blockchain, machine learning, and generative AI. Currently working as a
          Software Engineer at DigidenIT and Adjunct Lecturer at IIUC. I turn
          real-world problems into scalable, production-ready solutions.
        </p>

        <div className="hero-cta">
          <a
            href="/CV__Rahat_.pdf"
            className="btn-primary"
            target="_blank"
            rel="noreferrer"
            download
          >
            ↓ Download Resume
          </a>
          <Link to="/contact" className="btn-secondary">
            Let's Talk →
          </Link>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/Zayed-Rahat"
            className="social-link gh"
            target="_blank"
            rel="noreferrer"
            title="GitHub"
          >
            <FontAwesomeIcon icon={faGithubSquare} />
          </a>
          <a
            href="https://www.facebook.com/rahat.9215"
            className="social-link fb"
            target="_blank"
            rel="noreferrer"
            title="Facebook"
          >
            <FontAwesomeIcon icon={faFacebookSquare} />
          </a>
          <a
            href="https://www.linkedin.com/in/ahammed-zayed-uddin-rahat-18cse"
            className="social-link li"
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a
            href="https://www.instagram.com/zayed_rahat/?hl=en"
            className="social-link ig"
            target="_blank"
            rel="noreferrer"
            title="Instagram"
          >
            <FontAwesomeIcon icon={faInstagramSquare} />
          </a>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line" />
          <span className="scroll-label">scroll</span>
        </div>
      </header>
    </div>
  );
}

export default HomePage;

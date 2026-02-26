import React from 'react';

// Gradient placeholder icons for projects without screenshots
const CATEGORY_ICON = {
  Blockchain:     '⛓',
  Django:         '🐍',
  'AI / ML':      '🤖',
  MERN:           '⚡',
  'Next.js':      '▲',
  React:          '⚛',
  'React Native': '📱',
};

function ImagePlaceholder({ category, title }) {
  return (
    <div className="img-placeholder">
      <span className="placeholder-icon">
        {CATEGORY_ICON[category] || '💻'}
      </span>
      <span className="placeholder-label">{title}</span>
    </div>
  );
}

function MenuItems({ menuItem }) {
  return (
    <div className="portfolis">
      {menuItem.map((item) => (
        <div className="portfolio" key={item.id}>
          <div className="image-data">
            {item.image ? (
              <img src={item.image} alt={item.title} />
            ) : (
              <ImagePlaceholder category={item.category} title={item.title} />
            )}
            <div className="hover-overlay" />
            <div className="hover-items">
              <a href={item.link1} target="_blank" rel="noreferrer">
                ⌂ {item.icon1}
              </a>
              {item.link1 !== item.link2 && (
                <a href={item.link2} target="_blank" rel="noreferrer">
                  ↗ {item.icon2}
                </a>
              )}
            </div>
          </div>
          <div className="portfolio-info">
            <span className="portfolio-category">{item.category}</span>
            <h5>{item.title}</h5>
            <p>{item.details}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MenuItems;

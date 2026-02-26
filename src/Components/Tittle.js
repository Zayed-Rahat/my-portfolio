import React from 'react';

function Tittle({ title, span }) {
  return (
    <div className="Title">
      <span className="title-bg-text" aria-hidden="true">{title}</span>
      <h3>
        {title}
        {span && <span> {span}</span>}
      </h3>
    </div>
  );
}

export default Tittle;

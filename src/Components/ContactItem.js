import React from 'react';

function ContactItem({ icon, text1, text2, title }) {
  return (
    <div className="ContactItem">
      <div className="contact-card">
        <div className="contact-icon-wrap">
          <img src={icon} alt={title} />
        </div>
        <div className="contact-text">
          <p className="contact-label">{title}</p>
          <p>{text1}</p>
          {text2 && <p>{text2}</p>}
        </div>
      </div>
    </div>
  );
}

export default ContactItem;

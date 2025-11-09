import React, { useState } from 'react';
import './AccordionItem.css';

const AccordionItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="accordion-item">
      <div className="accordion-question" onClick={() => setOpen(!open)}>
        {question}
        <span>{open ? '−' : '+'}</span>
      </div>
      {open && <div className="accordion-answer">{answer}</div>}
    </div>
  );
};

export default AccordionItem;

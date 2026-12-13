import React, { useId, useState } from 'react';
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const TextareaInput = ({ state, placeholder, handleInputChange }) => {
  const tooltipId = useId();
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="input-window">
      <textarea
        placeholder={placeholder}
        value={state.input}
        onChange={(e) => handleInputChange(e.target.value)}
      />
      <button
        type="button"
        className="input-info"
        aria-label="About this input"
        aria-describedby={tooltipId}
        onMouseEnter={() => setDismissed(false)}
        onFocus={() => setDismissed(false)}
        onKeyDown={(e) => { if (e.key === 'Escape') setDismissed(true); }}
      >
        <FontAwesomeIcon icon={faCircleInfo} aria-hidden="true" />
      </button>
      <span className="input-tooltip" id={tooltipId} role="tooltip" hidden={dismissed}>
        Generate shape-matching JSON and wrong-type test cases from a request-body example.
      </span>
    </div>
  );
};

export default TextareaInput;

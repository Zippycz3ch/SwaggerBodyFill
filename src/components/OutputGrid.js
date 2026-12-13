import React from 'react';
import ReactJson from 'react-json-view';

// navigator.clipboard is unavailable outside secure contexts (e.g. plain HTTP).
const fallbackCopy = (text) => {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    if (!document.execCommand('copy')) throw new Error('execCommand copy failed');
  } finally {
    document.body.removeChild(textarea);
  }
};

const copyText = (text) => {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return new Promise((resolve) => {
    fallbackCopy(text);
    resolve();
  });
};

const OutputGrid = ({ outputs, copiedIndex, setCopiedIndex }) => {
  const handleCopy = (data, index) => {
    copyText(JSON.stringify(data, null, 2))
      .then(() => {
        setCopiedIndex(index);  // Set index to show "Copied!"
        setTimeout(() => setCopiedIndex(null), 2000);  // Reset after 2 seconds
      })
      .catch(err => console.error('Failed to copy text: ', err));
  };

  return (
    <div className="output-grid">
      {outputs.map((output, index) => (
        <div key={index} className={`output-container ${output.type === 'valid' ? 'output-valid' : 'output-non-valid'}`}>
          <button
            className={`copy-button ${copiedIndex === index ? 'copied' : ''}`}
            onClick={() => handleCopy(output.data, index)}
          >
            {copiedIndex === index ? 'Copied!' : 'Copy'}
          </button>
          <div className="scrollable-content">
            <ReactJson src={output.data} theme="monokai" collapsed={false} enableClipboard={false} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default OutputGrid;

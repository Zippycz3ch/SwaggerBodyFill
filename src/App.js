import React from 'react';
import { useAppState } from './hooks/useAppState';
import Header from './components/Header';
import TextareaInput from './components/TextareaInput';
import OutputGrid from './components/OutputGrid';
import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDice } from '@fortawesome/free-solid-svg-icons';

function App() {
  const { state, placeholder, handleGenerate, handleRandom, setCopiedIndex, updateInput } = useAppState();
  // Function to handle click on Generate
  const handleGenerateClick = () => {
    const input = state.input || placeholder;
    handleGenerate(input);
  };

  return (
    <div className="app">
      <Header error={state.error} />
      <TextareaInput state={state} placeholder={placeholder} handleInputChange={updateInput} />
      <div className="button-container">
        <button onClick={handleGenerateClick}>Generate</button>
        <button className="randomize-button" onClick={handleRandom} aria-label="Randomize">
          <FontAwesomeIcon className="randomize-dice" icon={faDice} />
        </button>
      </div>
      <OutputGrid outputs={state.outputs} copiedIndex={state.copiedIndex} setCopiedIndex={setCopiedIndex} />
    </div>
  );
}

export default App;

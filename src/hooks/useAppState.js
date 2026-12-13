import { useState } from 'react';
import { generateBodies } from '../utils/generateBodies';
import { nonValidGenerateBodies } from '../utils/nonvalidgenerateBodies';
import { getRandomExample } from '../utils/randomExample';

function generateForInput(input) {
  if (!input.trim()) {
    return { error: 'Input cannot be empty.' };
  }

  try {
    const jsonData = JSON.parse(input);
    const validOutputs = generateBodies(jsonData).map(body => ({ type: 'valid', data: body }));
    const nonValidOutputs = Array(2).fill().map(() => ({ type: 'non-valid', data: nonValidGenerateBodies(jsonData) }));

    return { input, outputs: [...validOutputs, ...nonValidOutputs], error: null };
  } catch (e) {
    return { error: `Invalid JSON: ${e.message}` };
  }
}

export function useAppState() {
  const placeholder = getRandomExample();
  const [state, setState] = useState(() => ({
    input: placeholder,
    outputs: [],
    copiedIndex: null,
    ...generateForInput(placeholder),
  }));

  const updateInput = (input) => {
    setState(prevState => ({
      ...prevState,
      input
    }));
  };

  const handleGenerate = (input) => {
    const result = generateForInput(input);
    setState(prevState => ({ ...prevState, ...result }));
  };

  const handleRandom = () => {
    const randomExample = getRandomExample();
    handleGenerate(randomExample);
  };

  const setCopiedIndex = (index) => {
    setState(prevState => ({
      ...prevState,
      copiedIndex: index
    }));
    setTimeout(() => {
      setState(prevState => ({
        ...prevState,
        copiedIndex: null
      }));
    }, 2000);
  };

  return {
    state,
    placeholder,
    handleGenerate,
    handleRandom,
    updateInput,
    setCopiedIndex
  };
}

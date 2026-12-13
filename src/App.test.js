import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./utils/randomExample', () => ({
  getRandomExample: () => '{"sampleField":"hello"}',
}));

test('fills in the starter request and generates examples on first load', () => {
  render(<App />);

  expect(screen.getByRole('textbox')).toHaveValue('{"sampleField":"hello"}');
  expect(screen.getAllByRole('button', { name: 'Copy' })).toHaveLength(6);
  expect(screen.getAllByText('sampleField')).toHaveLength(6);
});

test('replaces the starter examples when the user generates from their own request', () => {
  render(<App />);
  const input = screen.getByRole('textbox');

  fireEvent.change(input, { target: { value: '{"customField":true}' } });
  fireEvent.click(screen.getByRole('button', { name: 'Generate' }));

  expect(input).toHaveValue('{"customField":true}');
  expect(screen.queryByText('sampleField')).not.toBeInTheDocument();
  expect(screen.getAllByText('customField')).toHaveLength(6);
});

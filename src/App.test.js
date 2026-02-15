import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PPS Construction website', () => {
  render(<App />);
  const logoElement = screen.getByText(/PPS/i);
  expect(logoElement).toBeInTheDocument();
});

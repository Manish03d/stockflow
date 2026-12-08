import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders StockFlow heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /stockflow/i })).toBeInTheDocument();
  });
});

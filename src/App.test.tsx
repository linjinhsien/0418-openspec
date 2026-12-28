import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App smoke', () => {
  it('顯示攀岩紀錄標題', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: '攀岩紀錄' })).toBeInTheDocument();
  });
});

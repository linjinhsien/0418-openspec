import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => localStorage.clear());
  it('renders title and tabs, adds a climb, shows dashboard', () => {
    render(<App />);
    expect(screen.getByText('攀岩紀錄')).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/路線名稱/), { target: { value: 'Test Route' } });
    fireEvent.click(screen.getByText('新增紀錄'));
    expect(screen.getByText(/Test Route/)).toBeTruthy();
    fireEvent.click(screen.getByText('儀表板'));
    expect(screen.getByText(/總攀登次數/)).toBeTruthy();
  });
});

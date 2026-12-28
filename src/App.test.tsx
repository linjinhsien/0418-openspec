import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('顯示攀岩紀錄標題', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: '攀岩紀錄' })).toBeInTheDocument();
  });

  it('新增紀錄後列表出現路線名稱', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('路線名稱'), { target: { value: 'Test Route' } });
    fireEvent.click(screen.getByRole('button', { name: '新增紀錄' }));
    expect(screen.getByText('Test Route')).toBeInTheDocument();
  });
});

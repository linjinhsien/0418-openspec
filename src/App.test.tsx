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

  it('個人檔案儲存後介面切換為英文並顯示名稱', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '個人檔案' }));
    fireEvent.change(screen.getByLabelText('顯示名稱'), { target: { value: '小岩' } });
    fireEvent.change(screen.getByLabelText('語言'), { target: { value: 'en' } });
    fireEvent.click(screen.getByRole('button', { name: /Save/ }));
    expect(screen.getByRole('button', { name: 'Profile' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Climbing Log' })).toBeInTheDocument();
    expect(screen.getByDisplayValue('小岩')).toBeInTheDocument();
  });
  it('dashboard empty state', () => {
    render(<App />);
    fireEvent.click(screen.getByText('儀表板'));
    expect(screen.getByText(/目前沒有資料可顯示/)).toBeTruthy();
  });
});

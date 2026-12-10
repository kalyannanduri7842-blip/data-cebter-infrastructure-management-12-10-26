import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';

vi.mock('../services/api', () => ({
  api: {
    get: vi.fn().mockResolvedValue({ data: { data: {} } }),
    post: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('DATACORE Frontend', () => {
  it('renders login page with all 9 DCIM role portals', () => {
    render(<App />);
    expect(screen.getAllByText(/DATACORE/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Super Admin')).toBeInTheDocument();
    expect(screen.getByText('DC Manager')).toBeInTheDocument();
    expect(screen.getByText('Infra Engineer')).toBeInTheDocument();
    expect(screen.getByText('Network Admin')).toBeInTheDocument();
    expect(screen.getByText('Power Engineer')).toBeInTheDocument();
    expect(screen.getByText('Cooling Eng')).toBeInTheDocument();
    expect(screen.getByText('Security Officer')).toBeInTheDocument();
    expect(screen.getByText('Ops Technician')).toBeInTheDocument();
    expect(screen.getByText('Auditor')).toBeInTheDocument();
  });
});

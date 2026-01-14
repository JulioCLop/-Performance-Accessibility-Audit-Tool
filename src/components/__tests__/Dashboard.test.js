import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Dashboard from '../Dashboard';

describe('Dashboard', () => {
  it('renders dashboard title and subtitle', () => {
    render(<Dashboard />);
    expect(
      screen.getByText('Performance + Accessibility Audit Tool')
    ).toBeInTheDocument();
    expect(screen.getByText('Engineering maturity • Reporting UI')).toBeInTheDocument();
  });

  it('renders both Performance and Accessibility tabs', () => {
    render(<Dashboard />);
    expect(screen.getByRole('tab', { name: /performance/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /accessibility/i })).toBeInTheDocument();
  });

  it('switches between tabs when clicked', async () => {
    const user = userEvent.setup();
    render(<Dashboard />);

    const performanceTab = screen.getByRole('tab', { name: /performance/i });
    const accessibilityTab = screen.getByRole('tab', { name: /accessibility/i });

    // Performance tab should be active by default
    expect(performanceTab).toHaveAttribute('aria-selected', 'true');

    // Click accessibility tab
    await user.click(accessibilityTab);
    expect(accessibilityTab).toHaveAttribute('aria-selected', 'true');
    expect(performanceTab).toHaveAttribute('aria-selected', 'false');
  });
});

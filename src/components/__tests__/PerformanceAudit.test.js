import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PerformanceAudit from '../PerformanceAudit';

describe('PerformanceAudit', () => {
  it('renders input field and audit button', () => {
    render(<PerformanceAudit />);
    expect(screen.getByLabelText(/url to audit/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /run audit/i })).toBeInTheDocument();
  });

  it('shows error when trying to audit without URL', async () => {
    const user = userEvent.setup();
    render(<PerformanceAudit />);

    const auditButton = screen.getByRole('button', { name: /run audit/i });
    await user.click(auditButton);

    expect(screen.getByText(/please enter a valid url/i)).toBeInTheDocument();
  });

  it('runs audit when URL is provided', async () => {
    const user = userEvent.setup();
    render(<PerformanceAudit />);

    const urlInput = screen.getByLabelText(/url to audit/i);
    const auditButton = screen.getByRole('button', { name: /run audit/i });

    await user.type(urlInput, 'https://example.com');
    await user.click(auditButton);

    // Button should show loading state
    expect(screen.getByRole('button', { name: /auditing/i })).toBeInTheDocument();

    // Wait for results to appear
    await waitFor(
      () => {
        expect(screen.getByText(/performance audit results/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });
});

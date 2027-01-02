import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ContactPage } from '@/features/contact/pages/ContactPage';

describe('ContactPage', () => {
  it('renders verified phone, WhatsApp, and mailto contact actions', () => {
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: /Let’s Grow Together/i, level: 1 }),
    ).toBeInTheDocument();

    const phoneLink = screen.getByRole('link', { name: /8848276479/i });
    expect(phoneLink).toHaveAttribute('href', 'tel:8848276479');

    const landlineLink = screen.getByRole('link', { name: /04922 223156/i });
    expect(landlineLink).toHaveAttribute('href', 'tel:04922223156');

    const emailLink = screen.getByRole('link', {
      name: /masshorticulturefoundation@gmail\.com/i,
    });
    expect(emailLink).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:masshorticulturefoundation@gmail.com'),
    );

    const whatsappLink = screen.getByRole('link', {
      name: /WhatsApp/i,
    });
    expect(whatsappLink).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/918848276479'),
    );

    // Address is not set yet, so Office Address label must not render
    expect(screen.queryByText(/Office Address/i)).not.toBeInTheDocument();
  });
});

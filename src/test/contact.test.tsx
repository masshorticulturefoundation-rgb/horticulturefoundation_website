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

    const phoneLink = screen.getByRole('link', { name: '+918129615095' });
    expect(phoneLink).toHaveAttribute('href', 'tel:+918129615095');

    const emailLink = screen.getByRole('link', {
      name: 'masshorticulturefoundation@gmail.com',
    });
    expect(emailLink).toHaveAttribute(
      'href',
      'mailto:masshorticulturefoundation@gmail.com',
    );

    const whatsappLink = screen.getByRole('link', {
      name: /Chat on WhatsApp/i,
    });
    expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/918129615095');

    // Address is not set yet, so Office Address label must not render
    expect(screen.queryByText(/Office Address/i)).not.toBeInTheDocument();
  });
});

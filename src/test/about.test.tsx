import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AboutPage } from '@/features/about/pages/AboutPage';

describe('AboutPage', () => {
  it('renders all Trust Deed sections and the registered office map', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', {
        name: /Growing Communities\. Cultivating Opportunities\./i,
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Building Stronger Communities Through Horticulture/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Stronger Communities\. Sustainable Futures\./i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Creating Opportunities Through Collective Growth/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Creating Impact Through Meaningful Action/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /From Knowledge to Opportunity/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Working Towards Inclusive Rural Development/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Supporting Every Stage of Agricultural Growth/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Visit Our Registered Office/i }),
    ).toBeInTheDocument();

    // Map iframe and directions link when coordinates/URL are configured
    const mapIframe = screen.getByTitle(
      /Mass Horticulture Foundation Registered Office Map/i,
    );
    expect(mapIframe).toHaveAttribute(
      'src',
      'https://www.google.com/maps?q=10.6461048,76.5588608&z=15&output=embed',
    );
    expect(
      screen.getByRole('link', { name: /Get Directions/i }),
    ).toHaveAttribute('href', 'https://maps.app.goo.gl/hR7CEzyZDG2H2j7F9');
    expect(
      screen.getAllByText(/Alathur Taluk, Palakkad District/i).length,
    ).toBeGreaterThan(0);
  });
});

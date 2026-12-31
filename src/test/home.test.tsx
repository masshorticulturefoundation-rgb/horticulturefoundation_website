import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { homeHeroSlides } from '@/config/images';
import { HomePage } from '@/features/home/pages/HomePage';

describe('HomePage', () => {
  it('renders all core sections from centralized data', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', {
        name: /Building a Greener and Prosperous Future/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Sustainable Agriculture')).toBeInTheDocument();
    expect(screen.getByText('Community Development')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Floriculture Development' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Farmer Support')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /About Our Foundation/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Our Community Groups/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'SHG (Self Help Groups)' }),
    ).toBeInTheDocument();
  });

  it('renders hero slideshow controls and switches slides when multiple slides are configured', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    const dot2 = screen.getByRole('button', {
      name: `Show slide 2 of ${String(homeHeroSlides.length)}`,
    });
    expect(dot2).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(dot2);
    expect(dot2).toHaveAttribute('aria-pressed', 'true');

    const pauseBtn = screen.getByRole('button', { name: /Pause slideshow/i });
    fireEvent.click(pauseBtn);
    expect(
      screen.getByRole('button', { name: /Play slideshow/i }),
    ).toBeInTheDocument();
  });

  it('renders the featured project with Bush Jasmine tag linking to project detail', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Bush Jasmine')).toBeInTheDocument();
    const projectLink = screen.getByRole('link', {
      name: /Bush Jasmine/i,
    });
    expect(projectLink).toHaveAttribute(
      'href',
      '/projects/jasmine-cultivation-development',
    );
  });

  it('allows toggling between Our Vision and Our Mission in the home about section', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    const visionTab = screen.getByRole('tab', { name: /Our Vision/i });
    expect(visionTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByText(/We envision a green, self-reliant Kerala/i),
    ).toBeInTheDocument();

    const missionTab = screen.getByRole('tab', { name: /Our Mission/i });
    fireEvent.click(missionTab);
    expect(missionTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByText(/stand with farmers at every step, from seed to market/i),
    ).toBeInTheDocument();
  });
});

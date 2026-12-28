import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { routes } from '@/app/router';

function renderRoute(initialEntry: string) {
  const memoryRouter = createMemoryRouter(routes, {
    initialEntries: [initialEntry],
  });
  return render(<RouterProvider router={memoryRouter} />);
}

describe('Routing baseline', () => {
  it.each([
    ['/', 'Building a Greener and Prosperous Future'],
    ['/about', 'Growing Communities. Cultivating Opportunities.'],
    ['/projects', 'Diverse Agricultural Initiatives for a Better Tomorrow'],
    ['/projects/sample', 'Project Not Found'],
    ['/groups', 'Our Community Groups'],
    ['/gallery', 'Moments of Growth and Progress'],
    ['/gallery/groups/shg', 'SHG (Self Help Groups)'],
    ['/contact', 'Let’s Grow Together'],
    ['/non-existent-route', 'Page Not Found'],
  ])('renders route %s', async (path, expectedHeading) => {
    renderRoute(path);
    expect(
      await screen.findByRole('heading', { name: expectedHeading, level: 1 }),
    ).toBeInTheDocument();
  });
});

import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock('@/data/projects/projects', () => ({
  projects: [
    {
      id: 'proj-1',
      slug: 'published-project',
      title: 'Published Test Project',
      description: 'Verified project description.',
      image: '',
      isPublished: true,
      location: 'Palakkad',
      objectives: ['Objective One'],
    },
    {
      id: 'proj-2',
      slug: 'draft-project',
      title: 'Draft Unpublished Project',
      description: 'Should not appear publicly.',
      image: '',
      isPublished: false,
    },
  ],
}));

import { ProjectsPage } from '@/features/projects/pages/ProjectsPage';
import { ProjectDetailPage } from '@/features/projects/pages/ProjectDetailPage';

describe('ProjectsPage and ProjectDetailPage', () => {
  it('renders published projects and excludes unpublished projects', () => {
    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Published Test Project' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Draft Unpublished Project'),
    ).not.toBeInTheDocument();
  });

  it('renders detail page and omits empty optional sections', () => {
    render(
      <MemoryRouter initialEntries={['/projects/published-project']}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Published Test Project', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Palakkad').length).toBeGreaterThan(0);
    expect(screen.getByText('Objective One')).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Key Activities' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Project Photographs' }),
    ).not.toBeInTheDocument();
  });

  it('shows not-found state for unknown or unpublished project slugs', () => {
    render(
      <MemoryRouter initialEntries={['/projects/draft-project']}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Project Not Found', level: 1 }),
    ).toBeInTheDocument();
  });
});

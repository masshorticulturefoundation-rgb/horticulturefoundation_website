import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { groups } from '@/data/groups/groups';
import { GroupsPage } from '@/features/groups/pages/GroupsPage';

describe('GroupsPage', () => {
  it('renders all configured groups and links each to its gallery route', () => {
    render(
      <MemoryRouter>
        <GroupsPage />
      </MemoryRouter>,
    );

    const publishedGroups = groups.filter((group) => group.isPublished);
    for (const group of publishedGroups) {
      expect(
        screen.getByRole('heading', { name: group.name }),
      ).toBeInTheDocument();
    }

    const galleryLinks = screen.getAllByRole('link', { name: /View Gallery/i });
    expect(galleryLinks).toHaveLength(publishedGroups.length);

    publishedGroups.forEach((group, index) => {
      expect(galleryLinks[index]).toHaveAttribute(
        'href',
        `/gallery/groups/${group.slug}`,
      );
    });
  });
});

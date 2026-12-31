import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';

const publicRoutes = [
  '/',
  '/about',
  '/projects',
  '/projects/jasmine-cultivation-development',
  '/groups',
  '/gallery',
  '/gallery/groups/shg',
  '/gallery/groups/jlg',
  '/gallery/groups/farmers-club',
  '/gallery/groups/women-horti-club',
  '/contact',
] as const;

describe('SeoHead canonical URLs', () => {
  it.each(publicRoutes)(
    'generates exact canonical and og:url for %s',
    (route) => {
      render(
        <MemoryRouter initialEntries={[route]}>
          <SeoHead title="Test Page" />
        </MemoryRouter>,
      );

      const expectedUrl = `https://www.masshorticulturefoundation.in${route}`;
      const canonical = document.head.querySelector('link[rel="canonical"]');
      const ogUrl = document.head.querySelector('meta[property="og:url"]');

      expect(canonical).toHaveAttribute('href', expectedUrl);
      expect(ogUrl).toHaveAttribute('content', expectedUrl);
    },
  );
});

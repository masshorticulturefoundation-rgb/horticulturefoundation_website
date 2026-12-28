import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import {
  clearGalleryCache,
  normalizeCloudinaryResources,
} from '@/features/gallery/services/cloudinary-gallery';
import { cloudinaryConfig } from '@/config/cloudinary';
import { GalleryPage } from '@/features/gallery/pages/GalleryPage';
import { GroupGalleryPage } from '@/features/gallery/pages/GroupGalleryPage';

describe('Cloudinary normalization', () => {
  it('normalizes valid resources and skips malformed entries', () => {
    const payload = {
      resources: [
        {
          public_id: 'mass-horticulture/gallery/flower-1',
          version: 1700000000,
          format: 'jpg',
          width: 1200,
          height: 900,
          context: {
            custom: {
              alt: 'Jasmine cultivation field',
              caption: 'Morning harvest',
            },
          },
        },
        {
          public_id: 'mass-horticulture/gallery/no-context',
          format: 'png',
        },
        { invalid: true },
      ],
    };

    const result = normalizeCloudinaryResources(
      payload,
      'demo-cloud',
      'mhf_gallery',
      'General Activities',
    );

    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({
      publicId: 'mass-horticulture/gallery/flower-1',
      alt: 'Jasmine cultivation field',
      caption: 'Morning harvest',
      category: 'General Activities',
    });
    expect(result[0].secureUrl).toContain('res.cloudinary.com/demo-cloud/image/upload/');
    expect(result[1].alt).toBe(
      'Mass Horticulture Foundation – General Activities photograph',
    );
  });

  it('throws on invalid response shape', () => {
    expect(() =>
      normalizeCloudinaryResources(
        { unexpected: [] },
        'demo-cloud',
        'mhf_gallery',
        'General Activities',
      ),
    ).toThrow();
  });
});

describe('GalleryPage & GroupGalleryPage', () => {
  beforeEach(() => {
    clearGalleryCache();
    vi.restoreAllMocks();
    (cloudinaryConfig as { cloudName: string }).cloudName = 'demo-cloud';
  });

  it('loads images, switches categories, and opens/navigates/closes Lightbox', async () => {
    const fetchMock = vi.fn((input: RequestInfo | URL) => {
      const url =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      if (url.includes('mhf_shg.json')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              resources: [
                {
                  public_id: 'shg-photo-1',
                  format: 'jpg',
                  context: { custom: { caption: 'SHG Meeting' } },
                },
              ],
            }),
            { status: 200 },
          ),
        );
      }
      if (url.includes('mhf_gallery.json')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              resources: [
                {
                  public_id: 'general-photo-1',
                  format: 'jpg',
                  context: { custom: { caption: 'General Field' } },
                },
              ],
            }),
            { status: 200 },
          ),
        );
      }
      return Promise.resolve(new Response(null, { status: 404 }));
    });
    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter>
        <GalleryPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText('General Field')).toBeInTheDocument();
    expect(screen.getByText('SHG Meeting')).toBeInTheDocument();

    // Open lightbox on first image
    fireEvent.click(screen.getByRole('button', { name: /View General Field/i }));
    expect(
      screen.getByRole('dialog', { name: /Image preview/i }),
    ).toBeInTheDocument();

    // Navigate next with ArrowRight
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(screen.getByText(/2 \/ 2/)).toBeInTheDocument();

    // Close with Escape
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: /Image preview/i }),
    ).not.toBeInTheDocument();

    // Filter by SHG
    fireEvent.click(screen.getByRole('button', { name: 'SHG' }));
    await waitFor(() => {
      expect(screen.queryByText('General Field')).not.toBeInTheDocument();
    });
    expect(screen.getByText('SHG Meeting')).toBeInTheDocument();
  });

  it('shows empty state when no images exist for a group', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(null, { status: 404 }))),
    );

    render(
      <MemoryRouter initialEntries={['/gallery/groups/shg']}>
        <Routes>
          <Route path="/gallery/groups/:groupSlug" element={<GroupGalleryPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /No Photographs Yet/i }),
    ).toBeInTheDocument();
  });

  it('shows error state and retries on network failure', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('Network down'))
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            resources: [{ public_id: 'recovered-1', format: 'jpg' }],
          }),
          { status: 200 },
        ),
      );
    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter initialEntries={['/gallery/groups/jlg']}>
        <Routes>
          <Route path="/gallery/groups/:groupSlug" element={<GroupGalleryPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /Unable to Load Gallery/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Try Again/i }));
    expect(
      await screen.findByRole('button', {
        name: /View Mass Horticulture Foundation/i,
      }),
    ).toBeInTheDocument();
  });

  it('handles unknown group gallery slug safely', () => {
    render(
      <MemoryRouter initialEntries={['/gallery/groups/unknown-group']}>
        <Routes>
          <Route path="/gallery/groups/:groupSlug" element={<GroupGalleryPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: /Group Gallery Not Found/i, level: 1 }),
    ).toBeInTheDocument();
  });
});

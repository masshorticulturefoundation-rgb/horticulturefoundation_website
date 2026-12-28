import {
  cloudinaryConfig,
  galleryCategories,
  isCloudinaryConfigured,
} from '@/config/cloudinary';
import { getAdaptiveQuality, getAdaptiveWidth } from '@/utils/cloudinary-url';
import type { GalleryImage } from '@/types';

interface CloudinaryRawResource {
  public_id: string;
  version?: number;
  format?: string;
  width?: number;
  height?: number;
  context?: {
    custom?: {
      alt?: string;
      caption?: string;
    };
  };
}

export class GalleryServiceError extends Error {
  public readonly code: 'NOT_CONFIGURED' | 'TIMEOUT' | 'NETWORK' | 'INVALID_RESPONSE';

  constructor(
    code: 'NOT_CONFIGURED' | 'TIMEOUT' | 'NETWORK' | 'INVALID_RESPONSE',
    message: string,
  ) {
    super(message);
    this.name = 'GalleryServiceError';
    this.code = code;
  }
}

interface CacheEntry {
  data: GalleryImage[];
  expiresAt: number;
}

const listCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<GalleryImage[]>>();

export function clearGalleryCache(): void {
  listCache.clear();
  inFlightRequests.clear();
}

export function buildCloudinaryDeliveryUrl(
  cloudName: string,
  publicId: string,
  options: { width: number; crop?: 'fill' | 'limit'; format?: string; version?: number },
): string {
  const { width, crop = 'limit', format, version } = options;
  const targetWidth = getAdaptiveWidth(width);
  const quality = getAdaptiveQuality();
  const encodedId = publicId
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  const versionSegment = version ? `v${String(version)}/` : '';
  const ext = format ? `.${format}` : '';
  return `https://res.cloudinary.com/${encodeURIComponent(cloudName)}/image/upload/f_auto,q_${quality},dpr_auto,c_${crop},w_${String(targetWidth)}/${versionSegment}${encodedId}${ext}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseRawResource(item: unknown): CloudinaryRawResource | null {
  if (!isRecord(item) || typeof item.public_id !== 'string' || !item.public_id.trim()) {
    return null;
  }

  let customContext: { alt?: string; caption?: string } | undefined;
  if (isRecord(item.context) && isRecord(item.context.custom)) {
    customContext = {
      alt:
        typeof item.context.custom.alt === 'string'
          ? item.context.custom.alt.trim()
          : undefined,
      caption:
        typeof item.context.custom.caption === 'string'
          ? item.context.custom.caption.trim()
          : undefined,
    };
  }

  return {
    public_id: item.public_id.trim(),
    version: typeof item.version === 'number' ? item.version : undefined,
    format: typeof item.format === 'string' ? item.format : undefined,
    width: typeof item.width === 'number' ? item.width : undefined,
    height: typeof item.height === 'number' ? item.height : undefined,
    context: customContext ? { custom: customContext } : undefined,
  };
}

export function normalizeCloudinaryResources(
  payload: unknown,
  cloudName: string,
  tag: string,
  categoryLabel: string,
): GalleryImage[] {
  if (!isRecord(payload) || !Array.isArray(payload.resources)) {
    throw new GalleryServiceError(
      'INVALID_RESPONSE',
      'Received an unexpected response format from the image gallery.',
    );
  }

  const normalized: GalleryImage[] = [];

  for (const rawItem of payload.resources) {
    const resource = parseRawResource(rawItem);
    if (!resource) continue;

    const customAlt = resource.context?.custom?.alt;
    const customCaption = resource.context?.custom?.caption;

    normalized.push({
      id: `${tag}:${resource.public_id}`,
      publicId: resource.public_id,
      secureUrl: buildCloudinaryDeliveryUrl(cloudName, resource.public_id, {
        width: 1600,
        crop: 'limit',
        format: resource.format,
        version: resource.version,
      }),
      alt:
        customAlt && customAlt.length > 0
          ? customAlt
          : `Mass Horticulture Foundation – ${categoryLabel} photograph`,
      caption: customCaption && customCaption.length > 0 ? customCaption : undefined,
      category: categoryLabel,
      tag,
      width: resource.width,
      height: resource.height,
    });
  }

  return normalized;
}

async function fetchTagJson(
  cloudName: string,
  tag: string,
  categoryLabel: string,
  signal?: AbortSignal,
): Promise<GalleryImage[]> {
  const url = `https://res.cloudinary.com/${encodeURIComponent(cloudName)}/image/list/${encodeURIComponent(tag)}.json`;
  let attempt = 0;

  while (attempt <= cloudinaryConfig.maxRetries) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, cloudinaryConfig.requestTimeoutMs);

    const onExternalAbort = () => {
      controller.abort();
    };
    signal?.addEventListener('abort', onExternalAbort, { once: true });

    try {
      const response = await fetch(url, { signal: controller.signal });

      // Cloudinary returns 404 when a tag has 0 public assets or resource lists are restricted.
      if (response.status === 404) {
        return [];
      }

      if (!response.ok) {
        if (response.status >= 500 && attempt < cloudinaryConfig.maxRetries) {
          attempt += 1;
          continue;
        }
        throw new GalleryServiceError(
          'NETWORK',
          'Unable to load gallery images right now. Please try again.',
        );
      }

      let json: unknown;
      try {
        json = (await response.json()) as unknown;
      } catch {
        throw new GalleryServiceError(
          'INVALID_RESPONSE',
          'Unable to read gallery data.',
        );
      }

      return normalizeCloudinaryResources(json, cloudName, tag, categoryLabel);
    } catch (error) {
      if (signal?.aborted) {
        throw error;
      }
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new GalleryServiceError(
          'TIMEOUT',
          'The gallery request timed out. Please try again.',
        );
      }
      if (error instanceof GalleryServiceError) {
        throw error;
      }
      if (attempt < cloudinaryConfig.maxRetries) {
        attempt += 1;
        continue;
      }
      throw new GalleryServiceError(
        'NETWORK',
        'Network error while loading gallery images.',
      );
    } finally {
      clearTimeout(timeoutId);
      signal?.removeEventListener('abort', onExternalAbort);
    }
  }

  return [];
}

async function fetchSingleTagWithCache(
  tag: string,
  categoryLabel: string,
  options?: { bypassCache?: boolean; signal?: AbortSignal },
): Promise<GalleryImage[]> {
  const cloudName = cloudinaryConfig.cloudName;
  const now = Date.now();

  if (!options?.bypassCache) {
    const cached = listCache.get(tag);
    if (cached && cached.expiresAt > now) {
      return cached.data;
    }

    const existingPromise = inFlightRequests.get(tag);
    if (existingPromise) {
      return existingPromise;
    }
  }

  // Do NOT pass an individual caller's AbortSignal into a shared in-flight request:
  // React StrictMode (or rapid category switching) aborting the first caller would
  // otherwise poison the deduplicated promise for subsequent active callers.
  const requestPromise = fetchTagJson(cloudName, tag, categoryLabel)
    .then((data) => {
      listCache.set(tag, {
        data,
        expiresAt: Date.now() + cloudinaryConfig.cacheTtlMs,
      });
      return data;
    })
    .finally(() => {
      inFlightRequests.delete(tag);
    });

  inFlightRequests.set(tag, requestPromise);
  return requestPromise;
}

export async function fetchGalleryImages(
  tag: string,
  categoryLabel: string,
  options?: { bypassCache?: boolean; signal?: AbortSignal },
): Promise<GalleryImage[]> {
  if (!isCloudinaryConfigured()) {
    throw new GalleryServiceError(
      'NOT_CONFIGURED',
      'Gallery image delivery is not configured yet.',
    );
  }

  if (tag === 'all') {
    const tagCategories = galleryCategories.filter((cat) => cat.tag !== 'all');
    const settled = await Promise.allSettled(
      tagCategories.map((cat) =>
        fetchSingleTagWithCache(cat.tag, cat.label, options),
      ),
    );

    const seenPublicIds = new Set<string>();
    const combined: GalleryImage[] = [];
    let successCount = 0;
    let firstError: unknown = null;

    for (const result of settled) {
      if (result.status === 'fulfilled') {
        successCount += 1;
        for (const image of result.value) {
          if (!seenPublicIds.has(image.publicId)) {
            seenPublicIds.add(image.publicId);
            combined.push(image);
          }
        }
      } else if (!firstError) {
        firstError = result.reason;
      }
    }

    if (successCount === 0 && firstError) {
      throw firstError instanceof Error
        ? firstError
        : new GalleryServiceError('NETWORK', 'Unable to load gallery images.');
    }

    return combined;
  }

  return fetchSingleTagWithCache(tag, categoryLabel, options);
}

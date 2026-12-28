type CloudinaryQuality = 'auto' | 'auto:good' | 'auto:eco' | 'auto:low';

interface NetworkInformationLike {
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
  saveData?: boolean;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformationLike;
}

export interface CloudinaryTransformOptions {
  width?: number;
  crop?: 'limit' | 'fill';
  quality?: CloudinaryQuality;
}

function getConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === 'undefined') return undefined;
  return (navigator as NavigatorWithConnection).connection;
}

/**
 * Selects Cloudinary compression quality based on the visitor's connection
 * speed and Data Saver preference. Falls back to `auto` on unsupported browsers.
 */
export function getAdaptiveQuality(): CloudinaryQuality {
  const connection = getConnection();
  if (!connection) return 'auto';
  if (connection.saveData || connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
    return 'auto:low';
  }
  if (connection.effectiveType === '3g') {
    return 'auto:eco';
  }
  return 'auto';
}

/**
 * Caps requested image width on constrained connections (Save-Data / 2G)
 * so visitors don't download unnecessarily large assets.
 */
export function getAdaptiveWidth(requestedWidth: number): number {
  const connection = getConnection();
  if (!connection) return requestedWidth;
  if (connection.saveData || connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
    return Math.min(requestedWidth, 800);
  }
  if (connection.effectiveType === '3g') {
    return Math.min(requestedWidth, 1200);
  }
  return requestedWidth;
}

function splitCloudinaryUrl(url: string): { prefix: string; rest: string } | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  const marker = '/image/upload/';
  const markerIndex = trimmed.indexOf(marker);
  if (markerIndex === -1 || !trimmed.includes('res.cloudinary.com')) {
    return null;
  }

  const prefix = trimmed.slice(0, markerIndex + marker.length);
  const rest = trimmed.slice(markerIndex + marker.length);

  // Skip URLs that already contain explicit delivery transformations
  if (
    rest.startsWith('f_') ||
    rest.startsWith('q_') ||
    rest.startsWith('w_') ||
    rest.startsWith('c_') ||
    rest.startsWith('dpr_')
  ) {
    return null;
  }

  return { prefix, rest };
}

/**
 * Injects production Cloudinary delivery optimizations (f_auto, adaptive q_auto,
 * dpr_auto, crop, and network-capped width) into standard res.cloudinary.com URLs.
 * Leaves already-transformed or non-Cloudinary URLs untouched.
 */
export function optimizeCloudinaryUrl(
  url: string,
  options: CloudinaryTransformOptions = {},
): string {
  const parts = splitCloudinaryUrl(url);
  if (!parts) return url.trim();

  const { width = 1200, crop = 'limit', quality = getAdaptiveQuality() } = options;
  const targetWidth = getAdaptiveWidth(width);
  const transforms = `f_auto,q_${quality},dpr_auto,c_${crop},w_${String(targetWidth)}`;
  return `${parts.prefix}${transforms}/${parts.rest}`;
}

/**
 * Builds a responsive `srcSet` string for standard Cloudinary image URLs so the
 * browser downloads only the resolution matching the device viewport and DPR.
 */
export function buildCloudinarySrcSet(
  url: string,
  widths: readonly number[] = [480, 768, 1200, 1600],
  options: Omit<CloudinaryTransformOptions, 'width'> = {},
): string | undefined {
  const parts = splitCloudinaryUrl(url);
  if (!parts) return undefined;

  const { crop = 'limit', quality = getAdaptiveQuality() } = options;
  const uniqueWidths = [...new Set(widths.map((w) => getAdaptiveWidth(w)))].sort(
    (a, b) => a - b,
  );

  return uniqueWidths
    .map(
      (w) =>
        `${parts.prefix}f_auto,q_${quality},dpr_auto,c_${crop},w_${String(w)}/${parts.rest} ${String(w)}w`,
    )
    .join(', ');
}

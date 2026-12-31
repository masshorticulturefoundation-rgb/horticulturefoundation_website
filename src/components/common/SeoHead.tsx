import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '@/config/site';
import { siteImages } from '@/config/images';

interface SeoHeadProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  image,
  type = 'website',
  noIndex = false,
}: SeoHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const resolvedTitle = title
      ? siteConfig.titleTemplate.replace('%s', title)
      : siteConfig.defaultTitle;
    const resolvedDescription = description || siteConfig.defaultDescription;
    const canonicalUrl = `${siteConfig.baseUrl.replace(/\/$/, '')}${pathname}`;
    const resolvedImage = image || siteImages.homeHero || siteImages.logo;

    document.title = resolvedTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', resolvedDescription);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    );

    // Open Graph
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteConfig.siteName);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', siteConfig.locale);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', resolvedTitle);
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      resolvedDescription,
    );
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    if (resolvedImage) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    }

    // Twitter Card
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', resolvedTitle);
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      resolvedDescription,
    );
    if (resolvedImage) {
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, image, type, noIndex, pathname]);

  return null;
}

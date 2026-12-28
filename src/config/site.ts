export const siteConfig = {
  siteName: 'Mass Horticulture Foundation',
  defaultTitle: 'Mass Horticulture Foundation',
  titleTemplate: '%s | Mass Horticulture Foundation',
  defaultDescription:
    'Mass Horticulture Foundation — promoting sustainable horticulture, community empowerment, and farmer support.',
  baseUrl:
    (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
    'https://masshorticulture.org',
  locale: 'en_IN',
} as const;

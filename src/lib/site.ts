export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://cherini.tr').origin;
export const isProductionSite = process.env.NEXT_PUBLIC_SITE_ENV === 'production';

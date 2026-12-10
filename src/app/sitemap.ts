import type { MetadataRoute } from 'next';
import { isProductionSite, siteUrl } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return isProductionSite ? [{ url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1 }] : [];
}

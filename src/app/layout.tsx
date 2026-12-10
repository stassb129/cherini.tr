import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './editorial.scss';
import { isProductionSite, siteUrl } from '../lib/site';
const serif = Cormorant_Garamond({subsets:['latin','latin-ext','cyrillic'],weight:['300','400','500'],style:['normal','italic'],variable:'--serif',display:'swap'});
const sans = Manrope({subsets:['latin','latin-ext','cyrillic'],variable:'--sans',display:'swap'});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Andriano Cherini — Yurt dışı üretim, Türkiye',
  description: 'Andriano Cherini. Yurt dışı üretim — Türkiye. Franchise kapsamında MAKRO AYAKKABI İMALAT tarafından dikilen ayakkabılar.',
  alternates: { canonical: '/' },
  robots: { index: isProductionSite, follow: isProductionSite },
  openGraph: {
    type: 'website', url: '/', locale: 'tr_TR', siteName: 'Andriano Cherini',
    title: 'Andriano Cherini — Yurt dışı üretim, Türkiye',
    description: 'Yurt dışı üretim — Türkiye. Franchise kapsamında MAKRO AYAKKABI İMALAT tarafından dikilen ayakkabılar.',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Andriano Cherini' }],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
  },
  icons: { icon: { url: '/logo-round.svg', type: 'image/svg+xml', sizes: 'any' }, apple: '/logo.png' },
};
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="tr" translate="no"><body className={`${serif.variable} ${sans.variable}`}>{children}</body></html>}

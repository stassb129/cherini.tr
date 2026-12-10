import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './editorial.scss';
const serif = Cormorant_Garamond({subsets:['latin','latin-ext','cyrillic'],weight:['300','400','500'],style:['normal','italic'],variable:'--serif',display:'swap'});
const sans = Manrope({subsets:['latin','latin-ext','cyrillic'],variable:'--sans',display:'swap'});
export const metadata: Metadata = {metadataBase:new URL('https://cherini.tr'),title:'CHERINI — İstanbul’da üretilir',description:'CHERINI. İstanbul, Türkiye’de ayakkabı üretimi. MAKRO AYAKKABI İMALAT, Zeytinburnu.',robots:{index:false,follow:false},icons:{icon:{url:'/logo-round.svg',type:'image/svg+xml',sizes:'any'},apple:'/logo.png'}};
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="tr"><body className={`${serif.variable} ${sans.variable}`}>{children}</body></html>}

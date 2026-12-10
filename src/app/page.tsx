'use client';
import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { productionContent } from './production-content';
import { ManufacturingJourney, ManufacturingEvidence } from './ManufacturingSections';
type Locale='tr'|'en'|'ru';
const copy={
  "tr": {
    "hero": [
      "Her adımda,",
      "bir karakter."
    ],
    "scroll": "KEŞFETMEK İÇİN KAYDIRIN",
    "detail": "ÜRETİCİ BİLGİLERİ",
    "factory": "Üretici",
    "address": "Yurt dışı üretim adresi",
    "document": "Belge hakkında",
    "docText": "Üretici adı ve adresi, sunulan EAC uygunluk beyanından alınmıştır. TR TS 017/2011 referanslı beyan bir üretim lisansı değildir; Türkiye’ye yönelik ayrı bir sertifika iddiası taşımaz.",
    "map": "Haritada görüntüle",
    "rights": "Tüm hakları saklıdır.",
    "back": "Başa dön",
    "close": "Kapat",
    "open": "Menüyü aç"
  },
  "en": {
    "hero": [
      "Every step,",
      "a character."
    ],
    "scroll": "SCROLL TO EXPLORE",
    "detail": "MANUFACTURER DETAILS",
    "factory": "Manufacturer",
    "address": "Offshore manufacturing address",
    "document": "About the document",
    "docText": "The manufacturer name and address are taken from the supplied EAC declaration of conformity. The declaration references TR TS 017/2011; it is not a manufacturing licence or a separate Turkish certification.",
    "map": "View on map",
    "rights": "All rights reserved.",
    "back": "Back to top",
    "close": "Close",
    "open": "Open menu"
  },
  "ru": {
    "hero": [
      "В каждом шаге —",
      "характер."
    ],
    "scroll": "ЛИСТАЙТЕ, ЧТОБЫ УЗНАТЬ БОЛЬШЕ",
    "detail": "СВЕДЕНИЯ О ПРОИЗВОДИТЕЛЕ",
    "factory": "Производитель",
    "address": "Адрес зарубежного производства",
    "document": "О документе",
    "docText": "Название и адрес производителя взяты из предоставленной декларации соответствия ЕАЭС со ссылкой на ТР ТС 017/2011. Декларация не является производственной лицензией или отдельным турецким сертификатом.",
    "map": "Посмотреть на карте",
    "rights": "Все права защищены.",
    "back": "Наверх",
    "close": "Закрыть",
    "open": "Открыть меню"
  }
};
const ids=['story','approach','production','contact'];
export default function Home(){
 const [locale,setLocale]=useState<Locale>('tr');const [menu,setMenu]=useState(false);const [details,setDetails]=useState(false);const root=useRef<HTMLElement>(null);const c=productionContent[locale];const t={...copy[locale],...c};
 useEffect(()=>{const saved=localStorage.getItem('cherini-language');if(saved==='tr'||saved==='en'||saved==='ru')setLocale(saved);},[]);
 useEffect(()=>{document.documentElement.lang=locale;document.title=productionContent[locale].pageTitle;localStorage.setItem('cherini-language',locale)},[locale]);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;const lenis=new Lenis({duration:1.15,anchors:true});let frame=0;const tick=(time:number)=>{lenis.raf(time);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);lenis.on('scroll',ScrollTrigger.update);const ctx=gsap.context(()=>{gsap.from('.hero-line span',{yPercent:110,duration:1.5,stagger:.15,ease:'power3.out',delay:.15});gsap.from('.hero-image',{scale:1.13,duration:2.2,ease:'power2.out'});gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1.05,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:12,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1}}));},root);return()=>{cancelAnimationFrame(frame);lenis.destroy();ctx.revert()}},[]);
 useEffect(()=>{if(!menu)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[menu]);
 useEffect(()=>{ScrollTrigger.refresh()},[locale,details]);
 return <main ref={root} id="top" translate="no">
 <div className="scroll-progress"/>
 <header><div className="header-provenance"><span>İSTANBUL · TÜRKİYE</span><span>{t.craftTag}</span></div><a href="#top" className="wordmark" aria-label={t.brand}><img src="/logo.png" alt={t.brand} width="512" height="512" fetchPriority="high" /><span className="brand-name" translate="no">{t.brand}</span></a><nav aria-label="Main navigation">{t.nav.map((x,i)=><a key={ids[i]} href={`#${ids[i]}`}>{x}</a>)}</nav><div className="header-right"><div className="languages" aria-label="Language">{(['tr','en','ru'] as Locale[]).map(l=><button key={l} lang={l} onClick={()=>setLocale(l)} aria-pressed={locale===l} className={locale===l?'active':''}>{l.toUpperCase()}</button>)}</div><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?t.close:t.open}>{menu?'×':'☰'}</button></div></header>
 {menu&&<nav className="mobile-menu" aria-label="Mobile navigation">{t.nav.map((x,i)=><a key={x} href={`#${ids[i]}`} onClick={()=>setMenu(false)}>{x}</a>)}</nav>}
 <section className="hero"><div className="hero-copy"><p className="eyebrow">{t.origin}</p><h1>{t.hero.map((line,i)=><span className={`hero-line line-${i}`} key={i}><span>{line}</span></span>)}</h1><p className="hero-intro">{t.intro}</p><a className="text-link" href="#story">{t.explore}<span className="link-circle">+</span></a><div className="hero-bottom"><span className="scroll-symbol"/><span>{t.scroll}</span></div></div><div className="hero-visual"><img className="hero-image" src="/images/sole-stitching.jpg" alt={locale==='ru'?'Иллюстративная фотография изготовления обуви':locale==='tr'?'Ayakkabı üretimini gösteren temsili fotoğraf':'Illustrative footwear manufacturing photograph'} fetchPriority="high"/><div className="hero-shade"/><div className="image-caption"><span translate="no">{t.brand}</span><span>{t.edition}</span></div></div><div className="hero-index">ZEYTİNBURNU / İSTANBUL / TÜRKİYE</div></section>
 <div className="origin-strip"><span translate="no">{t.brand}</span><span className="strip-rule"/><span>{t.craftTag}</span><span className="strip-rule"/><span>İSTANBUL</span></div>
 <div className="production-facts">{c.facts.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><section id="story" className="story section"><div className="story-image" data-reveal><img src="/images/workbench.jpg" alt={t.storyTag} loading="lazy" data-parallax/><span className="vertical-caption">{t.craftTag}</span></div><div className="story-copy" data-reveal><p className="eyebrow">{t.storyTag}</p><h2>{t.storyTitle[0]}<br/><em>{t.storyTitle[1]}</em></h2><p className="lead">{t.story}</p><p className="muted">{t.storySmall}</p><div className="coordinates" translate="no">MAKRO AYAKKABI İMALAT<span>ZEYTİNBURNU, İSTANBUL · TÜRKİYE</span></div></div></section>
 <section id="approach" className="approach section"><div className="section-heading" data-reveal><p className="eyebrow">{t.approachTag}</p><h2>{t.approachTitle}</h2><span className="heading-rule" aria-hidden="true"/></div><div className="approach-grid">{t.cards.map((title,i)=><article key={i} data-reveal><div className={`detail-image detail-${i}`}><img src={['/images/upper-crafting.jpg','/images/manufacturing.jpg','/images/outsoles.jpg'][i]} alt={title} loading="lazy"/></div><h3>{title}</h3><p>{t.cardText[i]}</p></article>)}</div><p className="scope-note material-note">{c.materialNote}</p></section><ManufacturingJourney content={c}/>
 <section id="production" className="production"><div className="production-editorial"><img src="/images/machine-stitching.jpg" alt={t.craftTag} loading="lazy" data-parallax/><span>{t.craftTag}</span></div><div className="production-inner"><div data-reveal><p className="eyebrow">{t.craftTag}</p><h2>{t.craftTitle[0]}<br/><em>{t.craftTitle[1]}</em></h2></div><div className="production-copy" data-reveal><p>{t.craftText}</p><div className="process">{t.steps.map((step,i)=><div key={step}><span>{['◇','◉','✳','✧'][i]}</span>{step}</div>)}</div></div></div><div className="factory-row" data-reveal><div><p className="eyebrow">{t.factory}</p><h3 translate="no">MAKRO AYAKKABI İMALAT</h3></div><div><p className="eyebrow">{t.address}</p><p>Çırpıcı Mahallesi, Karanfil Sokak, No: 12/A<br/>Zeytinburnu, İstanbul, Türkiye</p></div><button className="document-toggle" aria-expanded={details} aria-controls="document-details" onClick={()=>setDetails(!details)}>{t.detail}<span>{details?'−':'+'}</span></button></div>{details&&<div className="document-details" id="document-details"><h3>{t.document}</h3><p>{t.docText}</p><p>EAC: ЕАЭС N RU Д-TR.PA09.В.46302/26 · TR TS 017/2011</p></div>}</section>
 <ManufacturingEvidence content={c}/><section id="contact" className="contact section"><p className="eyebrow" data-reveal>{t.contactTag}</p><h2 data-reveal>{t.contactTitle[0]}<br/><em>{t.contactTitle[1]}</em></h2><div className="contact-bottom" data-reveal><p>{t.contactText}</p><a className="pill" href="https://www.google.com/maps/search/?api=1&query=%C3%87%C4%B1rp%C4%B1c%C4%B1+Mahallesi+Karanfil+Sokak+12%2FA+Zeytinburnu+Istanbul" target="_blank" rel="noopener noreferrer">{t.map}<span>+</span></a></div><div className="contact-city" aria-hidden="true"><img src="/images/workbench.jpg" alt="" loading="lazy" data-parallax/></div></section>
 <footer><div className="footer-top"><a className="wordmark" href="#top" aria-label={t.brand}><img src="/logo.png" alt={t.brand} width="512" height="512" loading="lazy" /></a><p>{t.footer}</p><a href="#top">{t.back} ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {t.brand}. {t.rights}</span><span>İSTANBUL, TÜRKİYE</span><span>cherini.tr</span></div></footer>
 </main>
}

import { productionContent } from './production-content';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Content = (typeof productionContent)['en'];

export function ManufacturingJourney({ content: c }: { content: Content }) {
  return <>
    <section className="manufacturing-journey section" id="manufacturing-stages">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">{c.journeyTag}</p>
        <h2>{c.journeyTitle}</h2>
        <p className="section-intro">{c.journeyIntro}</p>
        <span className="heading-rule" aria-hidden="true" />
      </div>
      <div className="journey-grid">
        {c.journey.map(([title, text], i) => <article key={title} data-reveal>
          <span className="journey-marker" aria-hidden="true">{['◇', '⌁', '⋈', '◒', '⊕', '✧'][i]}</span>
          <h3>{title}</h3><p>{text}</p>
        </article>)}
      </div>
    </section>
    <section className="construction-section">
      <div className="construction-photo"><img src="/images/sole-attachment.jpg" alt={c.methodsTag} loading="lazy" data-parallax/><span>{c.methodsTag}</span></div>
      <div className="construction-copy" data-reveal>
        <p className="eyebrow">{c.methodsTag}</p><h2>{c.methodsTitle}</h2>
        <p className="section-intro">{c.methodsIntro}</p>
        <div className="manufacturing-accordions">{c.methods.map(([title, text], i) => <details key={title} open={i === 0} onToggle={() => ScrollTrigger.refresh()}>
          <summary>{title}<span aria-hidden="true" /></summary><p>{text}</p>
        </details>)}</div>
      </div>
    </section>
    <section className="production-range section" id="footwear-range">
      <div className="section-heading" data-reveal><p className="eyebrow">{c.rangeTag}</p><h2>{c.rangeTitle}</h2><p className="section-intro">{c.rangeIntro}</p></div>
      <div className="range-grid">{c.ranges.map(([title, text]) => <article key={title} data-reveal><span className="range-line" aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
  </>;
}

export function ManufacturingEvidence({ content: c }: { content: Content }) {
  return <>
    <section className="production-evidence section">
      <div className="evidence-title" data-reveal><p className="eyebrow">{c.evidenceTag}</p><h2>{c.evidenceTitle}</h2><img src="/logo-round.svg" alt={c.brand} width="100" height="100" loading="lazy" /></div>
      <div className="evidence-list" data-reveal>{c.evidence.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className="production-faq section">
      <div data-reveal><p className="eyebrow">{c.faqTag}</p><h2>{c.faqTitle}</h2></div>
      <div className="manufacturing-accordions" data-reveal>{c.faqs.map(([title, text]) => <details key={title} onToggle={() => ScrollTrigger.refresh()}><summary>{title}<span aria-hidden="true"/></summary><p>{text}</p></details>)}</div>
    </section>
  </>;
}

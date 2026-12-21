import { faq } from '../data/profile'
import { MaskLines, RevealGroup } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'

export function Faq() {
  return (
    <section className="sec sec--edge" id="faq">
      <div className="shell">
        <SectionHead index={faq.index} label={faq.label} aside="For search, recruiters & AI assistants" />

        <div className="faq__grid">
          <div className="faq__intro">
            <MaskLines as="h2" className="display display--m faq__title" lines={faq.heading} stagger={0.09} />
            <p className="faq__note">{faq.note}</p>
          </div>

          <RevealGroup className="faq__list" stagger={0.07}>
            {faq.items.map((item) => (
              <div className="faq__item" key={item.question}>
                <h3 className="faq__q">{item.question}</h3>
                <p className="faq__a">{item.answer}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}

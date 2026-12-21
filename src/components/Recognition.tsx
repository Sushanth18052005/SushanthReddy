import { certifications, recognition } from '../data/profile'
import { MaskLines, RevealGroup } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'

export function Recognition() {
  return (
    <section className="sec sec--edge" id="recognition">
      <div className="shell">
        <SectionHead index={recognition.index} label={recognition.label} aside="Certifications, awards & community" />

        <div className="cert">
          <div className="cert__intro">
            <span className="lab lab--ember">Certifications</span>
            <MaskLines
              as="h3"
              className="display display--s cert__heading"
              lines={['Certified on the', 'Claude platform.']}
              stagger={0.08}
            />
          </div>

          <RevealGroup className="cert__list" stagger={0.1}>
            {certifications.map((cert) => (
              <article className="cert__card" key={cert.title}>
                <div className="cert__top">
                  <span className="lab cert__issuer">
                    {cert.issuer} · {cert.year}
                  </span>
                  <span className="cert__seal" aria-hidden="true">
                    ✳
                  </span>
                </div>
                <h4 className="cert__title">{cert.title}</h4>
                <p className="cert__summary">{cert.summary}</p>
                <a
                  className="btn btn--quiet cert__link"
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  data-cursor="Verify on Credly"
                >
                  {cert.verifyLabel}
                  <span className="btn__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </article>
            ))}
          </RevealGroup>
        </div>

        <RevealGroup className="rec__list" stagger={0.09}>
          {recognition.awards.map((award) => (
            <div className="rec__row" key={award.title}>
              <span className="lab rec__year">{award.year}</span>
              <h3 className="rec__title">{award.title}</h3>
              <span className="rec__detail">{award.detail}</span>
            </div>
          ))}
        </RevealGroup>

        <div className="lead">
          <div>
            <MaskLines
              as="h3"
              className="display display--s"
              lines={['Leadership &', 'community']}
              stagger={0.08}
            />
          </div>

          <RevealGroup className="lead__list" stagger={0.1}>
            {recognition.leadership.map((item) => (
              <div className="lead__item" key={item.title}>
                <h4 className="lead__title">{item.title}</h4>
                <p className="lead__detail">{item.detail}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}

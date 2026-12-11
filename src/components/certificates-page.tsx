import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { certificateFiles } from '@/data/certificates';

export function CertificatesPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const certificates = [...certificateFiles].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="article-shell">
      <header className="article-topbar">
        <div className="article-topbar-inner">
          <a className="brand" href="#about" aria-label="Kareem Mousa Mahmoud - home">
            <span className="brand-copy">
              <strong>Kareem Mousa Mahmoud</strong>
              <small>Security Analyst</small>
            </span>
          </a>
          <div className="article-topbar-actions">
            <a className="text-link" href="#certifications">
              Back to portfolio
            </a>
            <a className="button button-sm" href="mailto:kareemousa17@gmail.com">
              Get in touch <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </header>

      <article className="article-wrap">
        <a className="back-link" href="#certifications">
          <ArrowLeft size={14} /> Back to portfolio
        </a>

        <div className="article-meta">
          <span className="post-category">Certifications</span>
        </div>

        <h1 className="article-title">Certificates</h1>
        <p className="article-summary">
          Tap any certificate to open the original PDF in a new tab.
        </p>

        <ul className="certificate-gallery">
          {certificates.map((certificate) => {
            const inner = (
              <>
                <span className="certificate-thumb">
                  {certificate.thumb ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${certificate.thumb}`}
                      alt={`${certificate.name} certificate`}
                      loading="lazy"
                    />
                  ) : (
                    <span className="certificate-thumb-empty">
                      <FileText size={34} />
                    </span>
                  )}
                  <span
                    className={`certificate-thumb-cta${
                      certificate.pdf ? '' : ' certificate-thumb-cta--muted'
                    }`}
                  >
                    {certificate.pdf ? (
                      <>
                        View PDF <ArrowUpRight size={14} />
                      </>
                    ) : (
                      'PDF coming soon'
                    )}
                  </span>
                </span>
                <span className="certificate-card-body">
                  <span className="certificate-name">
                    {certificate.name}
                    {certificate.selfStudy ? <em className="certificate-tag">(self study)</em> : null}
                  </span>
                  <span className="certificate-issuer">{certificate.issuer}</span>
                </span>
              </>
            );

            return (
              <li className="certificate-gallery-item" key={certificate.name}>
                {certificate.pdf ? (
                  <a
                    className="certificate-card"
                    href={`${import.meta.env.BASE_URL}${certificate.pdf}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${certificate.name} certificate PDF in a new tab`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="certificate-card certificate-card--pending">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </article>
    </main>
  );
}

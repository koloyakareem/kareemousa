import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { certificateFiles } from '@/data/certificates';

export function CertificatesPage() {
  return (
    <main className="article-shell">
      <header className="article-topbar">
        <div className="article-topbar-inner">
          <a className="brand" href="#about" aria-label="Kareem Mousa Mahmoud — home">
            <span className="brand-mark">KM</span>
            <span className="brand-copy">
              <strong>Kareem Mousa Mahmoud</strong>
              <small>Penetration Tester</small>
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
          Scanned copies of the certificates I have earned. Open any entry to view the original PDF.
        </p>

        <ul className="certificate-list">
          {certificateFiles.map((certificate) => (
            <li className="certificate-item" key={certificate.name}>
              <span className="certificate-icon">
                <FileText size={16} />
              </span>
              <span className="certificate-body">
                <span className="certificate-name">
                  {certificate.name}
                  {certificate.selfStudy ? <em className="certificate-tag">(self study)</em> : null}
                </span>
                <span className="certificate-issuer">{certificate.issuer}</span>
              </span>
              {certificate.pdf ? (
                <a
                  className="certificate-open"
                  href={`${import.meta.env.BASE_URL}${certificate.pdf}`}
                  target="_blank"
                  rel="noopener"
                >
                  View PDF <ArrowUpRight size={13} />
                </a>
              ) : (
                <span className="certificate-pending">PDF coming soon</span>
              )}
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getNoteMeta, loadNote, noteIndex, type NoteContent } from '@/lib/notes';

type NotePageProps = {
  slug: string;
};

export function NotePage({ slug }: NotePageProps) {
  const meta = getNoteMeta(slug);
  const [note, setNote] = useState<NoteContent | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setNote(null);
    setFailed(false);
    loadNote(slug)
      .then((content) => {
        if (active) setNote(content);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const position = noteIndex.findIndex((item) => item.slug === slug);
  const previous = position > 0 ? noteIndex[position - 1] : null;
  const next = position >= 0 && position < noteIndex.length - 1 ? noteIndex[position + 1] : null;

  return (
    <main className="site-shell note-shell">
      <header className="container topbar">
        <a className="brand-mark" href="#notes" aria-label="Back to Kareem Mousa Mahmoud portfolio">
          <span className="mark-box">KM</span>
          <span>
            <span className="brand-name">Kareem Mousa Mahmoud</span>
            <span className="brand-role">Penetration tester</span>
          </span>
        </a>
        <a className="nav-link note-topbar-link" href="#notes">All field notes</a>
      </header>

      <article className="container note-page">
        <a className="note-back" href="#notes"><ArrowLeft size={13} /> Back to portfolio</a>
        <div className="eyebrow">{meta?.category ?? 'Field note'}</div>
        <h1 className="note-title">
          {meta && <span className="note-title-icon" aria-hidden="true">{meta.icon}</span>}
          {meta?.title ?? 'Field note'}
        </h1>

        {failed ? (
          <p className="note-status">
            This note could not be loaded. <a href="#notes">Return to the field notes index</a>.
          </p>
        ) : note ? (
          <div className="note-prose" dangerouslySetInnerHTML={{ __html: note.html }} />
        ) : (
          <p className="note-status">Loading note…</p>
        )}

        <nav className="note-pager" aria-label="Note navigation">
          {previous ? (
            <a className="note-pager-link" href={`#/notes/${previous.slug}`}>
              <ArrowLeft size={14} /> <span><small>Previous</small>{previous.title}</span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className="note-pager-link note-pager-next" href={`#/notes/${next.slug}`}>
              <span><small>Next</small>{next.title}</span> <ArrowRight size={14} />
            </a>
          ) : (
            <span />
          )}
        </nav>

        <div className="note-footer-cta">
          <span>Want the full context behind these notes?</span>
          <a href="mailto:kareemousa17@gmail.com?subject=Field%20notes%20question">Start a conversation <ArrowUpRight size={13} /></a>
        </div>
      </article>
    </main>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { noteIndex } from '@/lib/notes';

export function FieldNotes() {
  return (
    <section className="container section" id="notes" data-testid="section-notes">
      <div className="section-header">
        <div>
          <div className="eyebrow">Field notes / 01—0{noteIndex.length}</div>
          <h2 className="section-title">The method,<br />written down.</h2>
        </div>
        <p className="section-intro">
          Working notes from the labs and engagements behind the work — commands, attack paths, and the reasoning that connects them.
        </p>
      </div>
      <div className="notes-grid">
        {noteIndex.map((note) => (
          <a key={note.slug} className="note-card" href={`#/notes/${note.slug}`} data-testid={`note-card-${note.slug}`}>
            <div className="note-card-top">
              <span className="note-card-icon" aria-hidden="true">{note.icon}</span>
              <span className="note-card-cat">{note.category}</span>
            </div>
            <h3>{note.title}</h3>
            <p>{note.summary}</p>
            <span className="note-card-link">Read note <ArrowUpRight size={13} /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

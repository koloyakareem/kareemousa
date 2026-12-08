import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react';
import { blogIndex, getPostMeta, getReadTime, loadPost, type BlogPost as BlogPostContent } from '@/lib/blog';

type BlogPostPageProps = {
  slug: string;
};

export function BlogPostPage({ slug }: BlogPostPageProps) {
  const meta = getPostMeta(slug);
  const [post, setPost] = useState<BlogPostContent | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setPost(null);
    setFailed(false);
    loadPost(slug)
      .then((content) => {
        if (active) setPost(content);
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

  const position = blogIndex.findIndex((item) => item.slug === slug);
  const previous = position > 0 ? blogIndex[position - 1] : null;
  const next = position >= 0 && position < blogIndex.length - 1 ? blogIndex[position + 1] : null;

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
            <a className="text-link" href="#blog">
              All articles
            </a>
            <a className="button button-sm" href="mailto:kareemousa17@gmail.com">
              Get in touch <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </header>

      <article className="article-wrap">
        <a className="back-link" href="#blog">
          <ArrowLeft size={14} /> Back to blog
        </a>

        <div className="article-meta">
          <span className="post-category">{meta?.category ?? 'Security'}</span>
          <span className="post-readtime">
            <Clock3 size={13} /> {getReadTime(slug)} min read
          </span>
        </div>

        <h1 className="article-title">
          <span aria-hidden="true">{meta?.icon}</span>
          {meta?.title ?? 'Security write-up'}
        </h1>

        {meta?.summary && <p className="article-summary">{meta.summary}</p>}

        {failed ? (
          <p className="article-status">
            This article could not be loaded. <a href="#blog">Return to the blog</a>.
          </p>
        ) : post ? (
          <div className="article-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        ) : (
          <p className="article-status">Loading article…</p>
        )}

        <nav className="article-pager" aria-label="Article navigation">
          {previous ? (
            <a className="pager-link" href={`#/blog/${previous.slug}`}>
              <ArrowLeft size={15} />
              <span>
                <small>Previous</small>
                {previous.title}
              </span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className="pager-link pager-next" href={`#/blog/${next.slug}`}>
              <span>
                <small>Next</small>
                {next.title}
              </span>
              <ArrowRight size={15} />
            </a>
          ) : (
            <span />
          )}
        </nav>

        <div className="article-cta">
          <div>
            <small>Want the full context?</small>
            <strong>I am happy to walk through the methodology and the fix.</strong>
          </div>
          <a className="button" href="mailto:kareemousa17@gmail.com?subject=Question%20about%20your%20blog">
            Start a conversation <ArrowUpRight size={14} />
          </a>
        </div>
      </article>
    </main>
  );
}

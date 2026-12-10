import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Bug,
  Clock3,
  Network,
  ScanLine,
  Search,
  Smartphone,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { blogIndex, getCategories, getReadTime } from '@/lib/blog';
import { SectionHead } from '@/components/section-head';

const categoryIcons: Record<string, typeof Search> = {
  Reconnaissance: Search,
  Scanning: ScanLine,
  Exploitation: Bug,
  'Active Directory': Network,
  Wireless: Wifi,
  'Mobile App PenTesting': Smartphone,
};

function CategoryIcon({ category, size = 15 }: { category: string; size?: number }) {
  const Icon = categoryIcons[category] ?? Sparkles;
  return <Icon size={size} aria-hidden="true" />;
}

export function Blog() {
  const categories = useMemo(() => ['All', ...getCategories()], []);
  const [activeCategory, setActiveCategory] = useState('All');
  const featured = blogIndex[0];

  const visiblePosts = blogIndex.filter((post) => {
    if (post.slug === featured.slug && activeCategory === 'All') return false;
    return activeCategory === 'All' || post.category === activeCategory;
  });

  return (
    <section id="blog" className="pf-section pf-blog" data-testid="section-blog">
      <div className="pf-container">
        <SectionHead
          eyebrow="Write-ups"
          icon={BookOpen}
          title="Security write-ups."
          lede="Practical notes from labs and engagements: commands I use, attack paths I test, and the reasoning that connects them."
        />

      {activeCategory === 'All' && (
        <a className="blog-feature" href={`#/blog/${featured.slug}`} data-testid={`blog-feature-${featured.slug}`}>
          <div className="blog-feature-copy">
            <div className="post-meta">
              <span className="post-category">
                <CategoryIcon category={featured.category} /> {featured.category}
              </span>
              <span className="post-readtime">
                <Clock3 size={13} /> {getReadTime(featured.slug)} min read
              </span>
            </div>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <span className="post-cta">
              Read article <ArrowUpRight size={14} />
            </span>
          </div>
          <div className="blog-feature-art" aria-hidden="true">
            <span className="blog-feature-icon">
              <CategoryIcon category={featured.category} size={54} />
            </span>
            <span className="blog-feature-label">Featured write-up</span>
          </div>
        </a>
      )}

      <div className="blog-toolbar">
        <div className="filter-chips" role="tablist" aria-label="Filter blog posts">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-chip ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="blog-count">
          {visiblePosts.length + (activeCategory === 'All' ? 1 : 0)} articles
        </span>
      </div>

      <div className="blog-grid">
        {visiblePosts.map((post) => (
          <a className="blog-card" href={`#/blog/${post.slug}`} key={post.slug} data-testid={`blog-card-${post.slug}`}>
            <div className="blog-card-top">
              <span className="blog-card-icon">
                <CategoryIcon category={post.category} size={18} />
              </span>
              <span className="post-category">{post.category}</span>
              <span className="post-readtime">
                <Clock3 size={12} /> {getReadTime(post.slug)} min
              </span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
            <span className="post-cta">
              Read article <ArrowUpRight size={13} />
            </span>
          </a>
        ))}
      </div>
      </div>
    </section>
  );
}

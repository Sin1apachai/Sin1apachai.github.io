import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Search, Share2, Rss } from 'lucide-react';
import { useEdition } from '../app/context';
import { filterStories, getStories } from '../content/stories';
import { asset, dateLabel, localPath, storyPath } from '../utils/routes';
import { profile } from '../content/profile';
import { PageHeading, StoryRow, SystemArt } from '../components/Editorial';
import type { Story } from '../types/content';
import Diagram from '../components/Diagram';

export function StoryListing({ kind }: { kind: Story['kind'] }) {
  const { t, language } = useEdition();
  const [params, setParams] = useSearchParams();
  const search = params.get('q') || '';
  const category = params.get('category') || '';
  const tag = params.get('tag') || '';
  const items = getStories(kind, language);
  const filtered = filterStories(items, search, category, tag);
  const title =
    kind === 'project' ? t.projectTitle : kind === 'article' ? t.journalTitle : t.architectureTitle;
  const intro =
    kind === 'project' ? t.projectIntro : kind === 'article' ? t.journalIntro : t.architectureIntro;
  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  return (
    <>
      <PageHeading title={title} intro={intro} />
      <div className="listing-layout">
        <div>
          <form className="story-filters" role="search" onSubmit={(e) => e.preventDefault()}>
            <label className="search-field">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">{t.search}</span>
              <input
                type="search"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => setFilter('q', e.target.value)}
              />
            </label>
            <label className="category-select">
              <span>{t.category}</span>
              <select value={category} onChange={(e) => setFilter('category', e.target.value)}>
                <option value="">{t.all}</option>
                {[...new Set(items.map((s) => s.category))].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </form>
          <div className="filter-tags" aria-label={t.tags}>
            {[...new Set(items.flatMap((s) => s.tags))].map((value) => (
              <button
                key={value}
                className={tag === value ? 'active' : ''}
                aria-pressed={tag === value}
                onClick={() => setFilter('tag', tag === value ? '' : value)}
              >
                {value}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {filtered.length} {language === 'th' ? 'เรื่อง' : 'stories'}
          </p>
          {filtered.length ? (
            <div className="story-list">
              {filtered.map((s) => (
                <StoryRow key={s.slug} story={s} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>{t.noResults}</h2>
              <button className="button" onClick={() => setParams({})}>
                {t.clear}
              </button>
            </div>
          )}
        </div>
        <aside className="listing-aside">
          {kind === 'architecture' ? (
            <SystemArt small />
          ) : (
            <>
              <p className="kicker">{t.archive}</p>
              {[...new Set(items.map((s) => s.date.slice(0, 4)))].map((year) => (
                <details key={year} open>
                  <summary>{year}</summary>
                  <ul>
                    {items
                      .filter((s) => s.date.startsWith(year))
                      .map((s) => (
                        <li key={s.slug}>
                          <Link to={storyPath(s)}>{s.title}</Link>
                        </li>
                      ))}
                  </ul>
                </details>
              ))}
            </>
          )}
          <div className="side-divider" />
          <p>{t.sourceNote}</p>
          {kind === 'article' && (
            <a
              className="text-link icon-link"
              href={asset(language === 'th' ? 'th/rss.xml' : 'rss.xml')}
            >
              <Rss size={16} />
              {t.rss}
            </a>
          )}
        </aside>
      </div>
    </>
  );
}

export function StoryDetail({ kind }: { kind: Story['kind'] }) {
  const { slug } = useParams();
  const { language, t } = useEdition();
  const [shareState, setShareState] = useState('');
  const [progress, setProgress] = useState(0);
  const items = getStories(kind, language);
  const index = items.findIndex((s) => s.slug === slug);
  const story = items[index];
  useEffect(() => {
    const update = () =>
      setProgress(
        Math.max(
          0,
          Math.min(
            1,
            window.scrollY /
              Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
          ),
        ),
      );
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [slug]);
  if (!story) return <NotFound />;
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareState(t.copied);
    } catch {
      setShareState(t.shareFailed);
    }
  }
  return (
    <article className="story-detail">
      <div
        className="reading-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <header className="article-heading">
        <Link
          className="kicker"
          to={localPath(
            kind === 'article' ? '/journal' : kind === 'project' ? '/projects' : '/architecture',
            language,
          )}
        >
          {story.category}
        </Link>
        <h1>{story.title}</h1>
        <p className="deck">{story.subtitle}</p>
        <div className="metadata">
          <time dateTime={story.date}>{dateLabel(story.date, language)}</time>
          <span>{t.readMinutes.replace('{minutes}', String(story.readingMinutes))}</span>
          <span>{story.status}</span>
        </div>
      </header>
      <div className="article-layout">
        <aside className="table-of-contents">
          <p className="kicker">{t.contents}</p>
          <ol>
            {story.toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ol>
          <button className="text-link icon-link" onClick={share}>
            <Share2 size={15} />
            {t.share}
          </button>
          <p role="status" className="metadata">
            {shareState}
          </p>
        </aside>
        <div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: story.html }} />
          {story.diagram && <Diagram />}
          <div className="article-source">
            <p>{t.editorial}</p>
            <a href={asset(profile.resume)}>{t.download}</a>
          </div>
          <div className="tag-list">
            {story.tags.map((tag) => (
              <Link
                key={tag}
                to={`${localPath(kind === 'article' ? '/journal' : kind === 'project' ? '/projects' : '/architecture', language)}?tag=${encodeURIComponent(tag)}`}
              >
                {tag}
              </Link>
            ))}
          </div>
          {story.repository && (
            <a
              className="text-link"
              href={story.repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          )}
          {kind === 'project' && !story.repository && (
            <p className="metadata">{t.privateProject}</p>
          )}
          <nav
            className="article-pagination"
            aria-label={language === 'en' ? 'Article navigation' : 'ไปยังบทความอื่น'}
          >
            {items[index - 1] && (
              <Link to={storyPath(items[index - 1])}>
                <span className="kicker">{t.previous}</span>
                {items[index - 1].title}
              </Link>
            )}
            {items[index + 1] && (
              <Link to={storyPath(items[index + 1])}>
                <span className="kicker">{t.next}</span>
                {items[index + 1].title}
              </Link>
            )}
          </nav>
        </div>
      </div>
      <section className="related-reading">
        <h2>{t.related}</h2>
        <div className="three-columns">
          {items
            .filter((s) => s.slug !== slug)
            .slice(0, 3)
            .map((s) => (
              <StoryRow key={s.slug} story={s} />
            ))}
          {items.length === 1 &&
            getStories('project', language)
              .slice(0, 2)
              .map((s) => <StoryRow key={s.slug} story={s} />)}
        </div>
      </section>
    </article>
  );
}
export function NotFound() {
  const { t, language } = useEdition();
  return (
    <section className="not-found">
      <p className="kicker">404 / THE HALL TIMES</p>
      <h1>{t.notFound}</h1>
      <p>{t.notFoundBody}</p>
      <Link className="button primary" to={localPath('/', language)}>
        {t.returnHome}
      </Link>
    </section>
  );
}

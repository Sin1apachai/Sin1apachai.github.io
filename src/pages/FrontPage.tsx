import { Link } from 'react-router-dom';
import { useEdition } from '../app/context';
import { profile, highlights } from '../content/profile';
import { publicExperiences as experiences } from '../content/experience';
import { getStories } from '../content/stories';
import { asset, localPath, storyPath } from '../utils/routes';
import { SectionHeading, StoryRow, SystemArt } from '../components/Editorial';

export default function FrontPage() {
  const { t, language } = useEdition();
  const projects = getStories('project', language);
  const articles = getStories('article', language);
  const architecture = getStories('architecture', language);
  return (
    <div className="front-page">
      <div className="front-grid">
        <aside className="editor-column">
          <p className="kicker red">{t.editorsNote}</p>
          <h2>{t.noteTitle}</h2>
          <p className="editor-copy">{profile.philosophy[language]}</p>
          <div className="editor-signature">{profile.nickname}.</div>
          <Link className="text-link" to={localPath('/about', language)}>
            {t.meet}
          </Link>
          <div className="side-divider" />
          <p className="kicker">{t.currentFocus}</p>
          <p>{profile.focus[language]}</p>
          <Link className="small-link" to={localPath('/technology', language)}>
            {t.focusLink}
          </Link>
          <div className="mini-classified">
            <p className="kicker">{t.resume}</p>
            <h3>{t.resumeTitle}</h3>
            <p>{t.resumeIntro}</p>
            <Link className="text-link" to={localPath('/resume', language)}>
              {t.viewResume}
            </Link>
          </div>
        </aside>
        <section className="lead-column">
          <p className="kicker lead-kicker">{t.coverStory}</p>
          <h1>{t.headline}</h1>
          <p className="lead-deck">{t.lead}</p>
          <p className="byline">{t.byline}</p>
          <div className="lead-visual">
            <SystemArt />
            <img
              src={asset(profile.portrait)}
              alt={profile.name}
              width="956"
              height="1102"
              fetchPriority="high"
              className="lead-portrait"
            />
          </div>
          <p className="caption">{t.portraitCaption}</p>
          <div className="feature-text">
            <p className="kicker">Go / Kafka / SQL</p>
            <h2>
              <Link to={localPath('/projects/order-processing', language)}>
                {t.featureHeadline}
              </Link>
            </h2>
            <p>{t.featureDeck}</p>
            <Link className="text-link" to={localPath('/projects/order-processing', language)}>
              {t.readStory}
            </Link>
          </div>
        </section>
        <aside className="news-column">
          <p className="kicker red">{t.latest}</p>
          <StoryRow anonymous story={projects.find((s) => s.slug === 'cloud-migration')!} compact />
          <StoryRow
            anonymous
            story={articles.find((s) => s.slug === 'operations-before-software')!}
            compact
          />
          <StoryRow
            anonymous
            story={articles.find((s) => s.slug === 'research-to-business')!}
            compact
          />
          <div className="index-box">
            <p className="kicker">{t.inside}</p>
            {(['experience', 'technology', 'architecture', 'journal'] as const).map((key) => (
              <Link key={key} to={localPath(`/${key}`, language)}>
                {t[key]}
              </Link>
            ))}
          </div>
        </aside>
      </div>
      <section className="results-strip" aria-label={t.results}>
        {highlights.map((h) => (
          <div key={h.value}>
            <strong>{h.value}</strong>
            <div>
              <h2>{h.label[language]}</h2>
              <p>{h.context[language]}</p>
            </div>
          </div>
        ))}
        <p className="source-line">{t.source}</p>
      </section>
      <section className="newspaper-section">
        <SectionHeading link={localPath('/experience', language)} label={t.viewCareer}>
          {t.career}
        </SectionHeading>
        <div className="career-preview">
          {experiences.slice(0, 4).map((e) => (
            <article key={e.id}>
              <p className="metadata">{e.roles[0].period[language]}</p>
              <h3>{e.roles[0].title}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="newspaper-section">
        <SectionHeading link={localPath('/projects', language)} label={t.allProjects}>
          {t.engineering}
        </SectionHeading>
        <div className="three-columns">
          {projects.map((s) => (
            <StoryRow anonymous key={s.slug} story={s} />
          ))}
        </div>
      </section>
      <div className="bottom-editorial">
        <section>
          <SectionHeading>{t.architectureTitle}</SectionHeading>
          <div className="architecture-teaser">
            <SystemArt small />
            <div>
              <p className="kicker">{architecture[0].category}</p>
              <h3>
                <Link to={storyPath(architecture[0])}>{architecture[0].title}</Link>
              </h3>
              <p>{architecture[0].subtitle}</p>
              <Link className="text-link" to={localPath('/architecture', language)}>
                {t.readStory}
              </Link>
            </div>
          </div>
        </section>
        <section>
          <SectionHeading>{t.journalTitle}</SectionHeading>
          <StoryRow anonymous story={articles[0]} compact />
          <Link className="text-link" to={localPath('/journal', language)}>
            {t.browseArchive}
          </Link>
        </section>
      </div>
      <section className="research-banner">
        <p className="kicker">{t.researchLabel}</p>
        <h2>{profile.research}</h2>
        <p>{profile.researchCitation}</p>
        <Link className="text-link" to={localPath('/journal/research-to-business', language)}>
          {t.readStory}
        </Link>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Download, Printer, Mail, Code2 as Github } from 'lucide-react';
import { useEdition } from '../app/context';
import { profile, highlights } from '../content/profile';
import { experiences, publicExperiences } from '../content/experience';
import { technology } from '../content/technology';
import { getStories } from '../content/stories';
import { asset, localPath, storyPath } from '../utils/routes';
import { PageHeading, SectionHeading } from '../components/Editorial';

export function AboutPage() {
  const { language, t } = useEdition();
  return (
    <>
      <PageHeading title={t.aboutTitle} intro={t.aboutIntro} />
      <div className="profile-spread">
        <figure>
          <img
            className="profile-photo"
            src={asset(profile.portrait)}
            alt={profile.name}
            width="956"
            height="1102"
          />
          <figcaption>{t.portraitCaption}</figcaption>
        </figure>
        <div>
          <p className="kicker">{profile.title[language]}</p>
          <h2 className="profile-name">{profile.name}</h2>
          <p className="deck">{profile.specialty[language]}</p>
          <p className="drop-cap">{profile.summary[language]}</p>
          <h3>{t.philosophy}</h3>
          <p>{profile.philosophy[language]}</p>
          <h3>{t.leadership}</h3>
          <p>{profile.leadership[language]}</p>
          <h3>{t.interests}</h3>
          <p>{profile.focus[language]}</p>
        </div>
      </div>
      <Qualifications />
      <p className="source-line">{t.source}</p>
    </>
  );
}
export function ExperiencePage() {
  const { language, t } = useEdition();
  return (
    <>
      <PageHeading title={t.career} intro={t.careerIntro} />
      <div className="experience-list">
        {publicExperiences.map((e) => (
          <article key={e.id} id={e.id} className="experience-entry">
            <div className="experience-date">
              <p className="kicker">{e.roles[0].period[language]}</p>
              <span className="archive-mark" aria-hidden="true">
                H
              </span>
            </div>
            <div>
              <h2>{e.roles[0].title}</h2>
              {e.roles.map((role) => (
                <section key={role.title}>
                  {e.roles.length > 1 && <h3>{role.title}</h3>}
                  {role.contract && <p className="metadata">{t.contract}</p>}
                  <ul>
                    {role.points.map((point) => (
                      <li key={point.en}>{point[language]}</li>
                    ))}
                  </ul>
                </section>
              ))}
              <div className="tag-list">
                {e.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              {e.projectSlugs && (
                <div className="related-projects">
                  <span>{t.relatedProjects}</span>
                  {e.projectSlugs.map((slug) => {
                    const s = getStories('project', language).find((x) => x.slug === slug);
                    return (
                      s && (
                        <Link key={slug} to={storyPath(s)}>
                          {s.title}
                        </Link>
                      )
                    );
                  })}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="source-line">{t.source}</p>
    </>
  );
}
export function TechnologyPage() {
  const { language, t } = useEdition();
  return (
    <>
      <PageHeading title={t.technologyTitle} intro={t.technologyIntro} />
      <div className="technology-table">
        {technology.map((row) => (
          <section key={row.name.en}>
            <h2>{row.name[language]}</h2>
            <ul>
              {row.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
function Qualifications() {
  const { language, t } = useEdition();
  return (
    <div className="qualifications">
      <section>
        <SectionHeading>{t.education}</SectionHeading>
        {profile.education.map((e) => (
          <article key={e.year}>
            <p className="kicker">{e.year}</p>
            <h3>{e.degree[language]}</h3>
            <p>{e.school[language]}</p>
            <p className="metadata">GPA {e.gpa}</p>
          </article>
        ))}
      </section>
      <section>
        <SectionHeading>{t.certifications}</SectionHeading>
        <ul className="certificate-list">
          {profile.certifications.map((c) => (
            <li key={c.name}>
              <span>{c.name}</span>
              <span className="metadata">{c.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
export function ResumePage() {
  const { language, t } = useEdition();
  return (
    <div className="resume-page">
      <PageHeading label="THE HALL TIMES" title={t.resumeTitle} intro={t.resumeIntro} />
      <div className="action-row no-print">
        <a className="button primary" href={asset(profile.resume)} download>
          <Download size={16} />
          {t.download}
        </a>
        <button className="button" onClick={() => window.print()}>
          <Printer size={16} />
          {t.print}
        </button>
      </div>
      <header className="resume-identity">
        <h2>{profile.name}</h2>
        <p>
          {profile.title[language]} — {profile.specialty[language]}
        </p>
        <p>{profile.location[language]}</p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.github}>{profile.github.replace('https://', '')}</a>
      </header>
      <section>
        <SectionHeading>{t.summary}</SectionHeading>
        <p>{profile.summary[language]}</p>
        <ul>
          {highlights.map((h) => (
            <li key={h.value}>{h.summary[language]}</li>
          ))}
        </ul>
      </section>
      <section>
        <SectionHeading>{t.experience}</SectionHeading>
        {experiences.map((e) => (
          <article className="resume-job" key={e.id}>
            <h3>{e.company}</h3>
            {e.roles.map((role) => (
              <div key={role.title}>
                <p>
                  <strong>{role.title}</strong>
                </p>
                <p className="metadata">
                  {role.period[language]}
                  {role.contract ? ` (${t.contract})` : ''}
                </p>
                <ul>
                  {role.points.map((p) => (
                    <li key={p.en}>{p[language]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </section>
      <section>
        <SectionHeading>{t.technology}</SectionHeading>
        <div className="resume-skills">
          {technology.map((item) => (
            <p key={item.name.en}>
              <strong>{item.name[language]}:</strong> {item.items.join(', ')}
            </p>
          ))}
        </div>
      </section>
      <Qualifications />
      <section>
        <SectionHeading>{t.selectedProjects}</SectionHeading>
        <ul>
          {getStories('project', language)
            .slice(0, 3)
            .map((s) => (
              <li key={s.slug}>
                <Link to={storyPath(s)}>{s.title}</Link> — {s.subtitle}
              </li>
            ))}
        </ul>
      </section>
      <section>
        <SectionHeading>{t.research}</SectionHeading>
        <h3>{profile.research}</h3>
        <p>{profile.researchCitation}</p>
      </section>
      <p className="source-line">{t.source}</p>
    </div>
  );
}
export function ContactPage() {
  const { language, t } = useEdition();
  return (
    <>
      <PageHeading title={t.contactTitle} intro={t.contactIntro} />
      <div className="classifieds">
        <section className="contact-ad">
          <p className="kicker">{t.availability}</p>
          <h2>{t.write}</h2>
          <p>{t.contactNote}</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="button primary" href={`mailto:${profile.email}`}>
            <Mail size={18} />
            {t.write}
          </a>
        </section>
        <section className="contact-details">
          <p className="kicker">{t.findGithub}</p>
          <h2>{profile.github.split('/').pop()}</h2>
          <a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">
            <Github size={18} />
            GitHub
          </a>
          <div className="side-divider" />
          <h3>{profile.name}</h3>
          <p>{profile.title[language]}</p>
          <p>{profile.location[language]}</p>
          <Link className="text-link" to={localPath('/resume', language)}>
            {t.viewResume}
          </Link>
        </section>
      </div>
    </>
  );
}

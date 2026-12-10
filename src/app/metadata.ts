import { en } from '../i18n/en';
import { th } from '../i18n/th';
import { profile } from '../content/profile';
import { stories } from '../content/stories';
import { absoluteUrl, languageOf, localPath, stripLanguage, storyPath } from '../utils/routes';
export function getMetadata(pathname: string) {
  const language = languageOf(pathname);
  const t = language === 'th' ? th : en;
  const path = stripLanguage(pathname).replace(/\/$/, '') || '/';
  const section = path.split('/')[1] as keyof typeof en;
  const story = stories.find(
    (s) => storyPath(s).replace(/\/$/, '') === pathname.replace(/\/$/, ''),
  );
  const title =
    story?.title ||
    (path === '/' ? `${profile.name} — ${profile.title[language]}` : t[section] || t.notFound);
  const description = story?.subtitle || profile.summary[language];
  const canonical = absoluteUrl(localPath(path, language));
  const person = {
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.nickname,
    jobTitle: profile.title[language],
    url: absoluteUrl('/'),
    sameAs: [profile.github],
    image: absoluteUrl('/images/chairoj.webp'),
  };
  const jsonLd = story
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: story.title,
        description,
        datePublished: story.date,
        inLanguage: language,
        author: { '@type': 'Organization', name: 'The Hall Times editorial desk' },
        about: person,
        mainEntityOfPage: canonical,
      }
    : { '@context': 'https://schema.org', ...person };
  return {
    title: `${title} | The Hall Times`,
    description,
    canonical,
    language,
    jsonLd,
    story: Boolean(story),
    alternates: { en: absoluteUrl(localPath(path, 'en')), th: absoluteUrl(localPath(path, 'th')) },
  };
}
export function headHtml(pathname: string) {
  const m = getMetadata(pathname);
  const escape = (value: string) =>
    value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return `<title>${escape(m.title)}</title><meta name="description" content="${escape(m.description)}"><link rel="canonical" href="${m.canonical}"><link rel="alternate" hreflang="en" href="${m.alternates.en}"><link rel="alternate" hreflang="th" href="${m.alternates.th}"><link rel="alternate" hreflang="x-default" href="${m.alternates.en}"><meta property="og:type" content="${m.story ? 'article' : 'website'}"><meta property="og:title" content="${escape(m.title)}"><meta property="og:description" content="${escape(m.description)}"><meta property="og:url" content="${m.canonical}"><meta property="og:image" content="${absoluteUrl('/images/social-preview.png')}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(m.jsonLd).replaceAll('<', '\\u003c')}</script>`;
}

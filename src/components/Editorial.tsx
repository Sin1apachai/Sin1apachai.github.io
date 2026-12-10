import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { useEdition } from '../app/context';
import { dateLabel, storyPath } from '../utils/routes';
import type { Story } from '../types/content';

export function PageHeading({
  label,
  title,
  intro,
}: {
  label?: string;
  title: string;
  intro: string;
}) {
  return (
    <header className="page-heading">
      {label && <p className="kicker">{label}</p>}
      <h1>{title}</h1>
      <p className="deck">{intro}</p>
    </header>
  );
}
export function SectionHeading({
  children,
  link,
  label,
}: {
  children: ReactNode;
  link?: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      {link && <Link to={link}>{label}</Link>}
    </div>
  );
}
export function StoryRow({
  story,
  compact = false,
  anonymous = false,
}: {
  story: Story;
  compact?: boolean;
  anonymous?: boolean;
}) {
  const { t, language } = useEdition();
  return (
    <motion.article initial={false} className={`story-row ${compact ? 'compact' : ''}`}>
      <p className="kicker">{story.category}</p>
      <h3>
        <Link to={storyPath(story)}>{story.title}</Link>
      </h3>
      <p>{anonymous ? story.anonymousSubtitle || story.subtitle : story.subtitle}</p>
      <div className="metadata">
        <time dateTime={story.date}>{dateLabel(story.date, language)}</time>
        <span>{t.readMinutes.replace('{minutes}', String(story.readingMinutes))}</span>
      </div>
    </motion.article>
  );
}
export function SystemArt({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={`system-art ${small ? 'small' : ''}`}
      viewBox="0 0 720 340"
      role="img"
      aria-label="Editorial illustration of connected business systems"
    >
      <defs>
        <pattern
          id="hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M0 0V6" stroke="currentColor" strokeWidth=".5" opacity=".22" />
        </pattern>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".65" fill="currentColor" opacity=".3" />
        </pattern>
      </defs>
      <rect width="720" height="340" fill="url(#dots)" />
      <g stroke="currentColor" fill="none" strokeWidth="1.3">
        <path d="M60 257 347 90 656 252 369 420Z" opacity=".3" />
        <path d="m120 230 240-139 241 132-241 140Z" strokeDasharray="5 5" />
        <path d="m304 192 56-32 57 32-57 33Z" fill="var(--paper)" />
        <path d="m304 192 0 56 56 33 57-33v-56m-57 33v56" fill="url(#hatch)" />
        <path
          d="M360 160v-30m0 0-154-71m154 71 154-71M304 224l-94 54m207-54 94 54"
          strokeWidth="2"
        />
        <g transform="translate(150 28)">
          <path d="m0 32 55-32 56 32-56 32Z" fill="var(--paper)" />
          <path d="M0 32v78l55 32 56-32V32M55 64v78" fill="url(#hatch)" />
          <path d="m8 51 38 22m-38-5 38 22M8 85l38 22M8 102l38 22" />
          <path d="m65 72 36-20m-36 38 36-20m-36 38 36-20" strokeWidth="3" />
        </g>
        <g transform="translate(462 28)">
          <path d="m0 32 55-32 56 32-56 32Z" fill="var(--paper)" />
          <path d="M0 32v78l55 32 56-32V32M55 64v78" fill="url(#hatch)" />
          <path d="m10 53 32 18v22L10 75Zm0 43 32 18v13l-32-18" />
          <path d="m65 72 36-20m-36 38 36-20m-36 38 36-20" strokeWidth="3" />
        </g>
        <g transform="translate(135 231)">
          <path d="m0 24 42-24 43 24-43 25Z" fill="var(--paper)" />
          <path d="M0 24v40l42 25 43-25V24M42 49v40" fill="url(#hatch)" />
          <path d="m8 43 26 15m18 0 25-15" />
        </g>
        <g transform="translate(489 231)">
          <ellipse cx="42" cy="20" rx="44" ry="22" fill="var(--paper)" />
          <path d="M-2 20v48c0 29 88 29 88 0V20M-2 44c0 29 88 29 88 0" fill="url(#hatch)" />
        </g>
        <circle cx="360" cy="129" r="5" fill="var(--paper)" />
        <circle cx="248" cy="257" r="4" fill="var(--paper)" />
        <circle cx="471" cy="256" r="4" fill="var(--paper)" />
      </g>
      <g fill="currentColor" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="2">
        <text x="37" y="30">
          RECEIVE
        </text>
        <text x="586" y="30">
          PROCESS
        </text>
        <text x="315" y="318">
          CONNECT THE WORK
        </text>
      </g>
    </svg>
  );
}

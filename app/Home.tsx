import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Content, Entry, Media } from './content';

function MediaBox({ media }: { media: Media }) {
  return (
    <div className="group relative w-full overflow-hidden rounded-md bg-neutral-100 ring-1 ring-black/5 sm:w-56">
      <video
        src={media.video}
        poster={media.poster}
        autoPlay
        loop
        muted
        playsInline
        aria-label={media.alt}
        className="block w-full"
      />
      {media.hover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={media.hover}
          alt="AWSIM camera images (top) and the surrogate re-render (bottom)"
          className="absolute inset-0 h-full w-full bg-white object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
    </div>
  );
}

function EntryRow({ e, lang }: { e: Entry; lang: Content['lang'] }) {
  return (
    <article className="flex flex-col gap-4 sm:flex-row sm:gap-6">
      {e.media && (
        <div className="shrink-0">
          <MediaBox media={e.media} />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-neutral-900">
          {e.href ? (
            <a href={e.href} target="_blank" rel="noopener noreferrer" className="!text-neutral-900 hover:!text-[var(--accent)]">
              {e.title}
            </a>
          ) : (
            e.title
          )}
        </h3>
        <p className="mt-0.5 text-sm text-neutral-500">
          <span className={lang === 'en' ? 'italic' : ''}>{e.meta}</span> · {e.period}
        </p>
        <p className="mt-2 text-neutral-700">{e.summary}</p>
        {e.details && (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.94rem] text-neutral-600">
            {e.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        )}
        {(e.tags || e.links) && (
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            {e.links?.map((l) =>
              l.href ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                  [{l.label}]
                </a>
              ) : (
                <span key={l.label} className="text-neutral-400">
                  [{l.label}]
                </span>
              ),
            )}
            {e.tags?.map((t) => (
              <span key={t} className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs text-neutral-600">
                {t}
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="mb-6 text-xl font-semibold tracking-tight text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

function Entries({ entries, lang }: { entries: Entry[]; lang: Content['lang'] }) {
  return (
    <div className="space-y-10">
      {entries.map((e) => (
        <EntryRow key={e.title} e={e} lang={lang} />
      ))}
    </div>
  );
}

function DatedList({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <ul className="space-y-1.5 text-[0.94rem] text-neutral-700">
      {rows.map(([d, t], i) => (
        <li key={i} className="flex gap-4">
          <span className="w-16 shrink-0 font-mono text-sm leading-6 text-neutral-400">{d}</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Home({ c }: { c: Content }) {
  return (
    <main lang={c.lang} className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-8 flex justify-end text-sm">
        <Link href={c.switchHref}>{c.switchLabel}</Link>
      </nav>

      <header className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">{c.name}</h1>
          {c.lang === 'ja' && <p className="mt-1 text-neutral-500">Gakuto Mori</p>}
          {c.bio.map((p, i) => (
            <p key={i} className={`${i === 0 ? 'mt-5' : 'mt-3'} text-neutral-700`}>
              {p}
            </p>
          ))}
          <p className="mt-5 text-sm">
            <a href="mailto:gakuto0177@gmail.com">Email</a>
            <span className="mx-2 text-neutral-300">/</span>
            <a href="https://github.com/morigakuto" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <span className="mx-2 text-neutral-300">/</span>
            <a href="https://cinapslab.com" target="_blank" rel="noopener noreferrer">
              Lab
            </a>
          </p>
        </div>
        <Image
          src="/profile.png"
          alt={c.name}
          width={1506}
          height={1484}
          priority
          className="h-36 w-36 rounded-full object-cover ring-1 ring-black/5 sm:h-40 sm:w-40"
        />
      </header>

      <Section title={c.headings.news}>
        <DatedList rows={c.news} />
      </Section>

      <Section title={c.headings.research}>
        <Entries entries={c.research} lang={c.lang} />
      </Section>

      <Section title={c.headings.projects}>
        <Entries entries={c.projects} lang={c.lang} />
      </Section>

      <Section title={c.headings.experience}>
        <Entries entries={c.experience} lang={c.lang} />
      </Section>

      <Section title={c.headings.honors}>
        <DatedList rows={c.honors} />
      </Section>

      <Section title={c.headings.education}>
        <ul className="space-y-3 text-[0.94rem] text-neutral-700">
          {c.education.map(([d, t, n]) => (
            <li key={t} className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
              <span className="w-32 shrink-0 font-mono text-sm leading-6 text-neutral-400">{d}</span>
              <span>
                {t}
                {n && <span className="block text-sm text-neutral-500">{n}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={c.headings.skills}>
        <dl className="space-y-1.5 text-[0.94rem]">
          {c.skills.map(([k, v]) => (
            <div key={k} className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="w-40 shrink-0 text-neutral-400">{k}</dt>
              <dd className="text-neutral-700">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <footer className="mt-16 border-t border-neutral-200 pt-6 text-sm text-neutral-500">
        {c.footer} · <a href="mailto:gakuto0177@gmail.com">gakuto0177@gmail.com</a>
      </footer>
    </main>
  );
}

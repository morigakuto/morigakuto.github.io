import Link from 'next/link';
import type { Content, Project } from './content';
import { Footer, Tags } from './Home';
import { Stats } from './figures';

export default function ProjectPage({ c, p }: { c: Content; p: Project }) {
  const home = c.root ? `${c.root}/` : '/';
  const other = c.lang === 'ja' ? `/en/projects/${p.slug}/` : `/projects/${p.slug}/`;
  return (
    <main lang={c.lang} className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-10 flex items-center justify-between text-sm">
        <Link href={home}>{c.ui.back}</Link>
        <Link href={other}>{c.switchLabel}</Link>
      </nav>

      <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">{p.title}</h1>
      <p className="mt-2 text-neutral-500">
        {p.context} · {p.period}
      </p>
      <div className="mt-4">
        <Tags tags={p.tags} />
      </div>

      {p.video && (
        <figure className="mt-8">
          <div className={`group relative overflow-hidden rounded-lg ring-1 ring-black/5 ${p.video.portrait ? 'mx-auto max-w-xs' : ''}`}>
            <video src={p.video.src} poster={p.video.poster} autoPlay loop muted playsInline className="block w-full" />
            {p.video.hover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.video.hover}
                alt=""
                className="absolute inset-0 h-full w-full bg-white object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            )}
          </div>
          <figcaption className="mt-2 text-sm text-neutral-500">{p.video.caption}</figcaption>
        </figure>
      )}

      {p.stats && <Stats items={p.stats} />}

      {p.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-lg font-semibold text-neutral-900">{s.heading}</h2>
          {s.body.map((b, i) => (
            <p key={i} className="mt-3 text-neutral-700">
              {b}
            </p>
          ))}
          {s.extra}
        </section>
      ))}

      {p.links && (
        <p className="mt-10 flex flex-wrap gap-3 text-sm">
          {p.links.map((l) =>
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
        </p>
      )}

      <Footer c={c} />
    </main>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Content, Project } from './content';

export function Thumb({ p }: { p: Project }) {
  const t = p.thumb;
  if (t?.video) {
    return (
      <video
        src={t.video}
        poster={t.image}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
        className="aspect-video w-full object-cover"
      />
    );
  }
  return (
    <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
      <span className="text-2xl font-semibold tracking-tight text-slate-400">{t?.label ?? p.title}</span>
    </div>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs text-neutral-600">
          {t}
        </span>
      ))}
    </div>
  );
}

function Card({ p, root }: { p: Project; root: string }) {
  const inner = (
    <>
      <div className="overflow-hidden rounded-lg ring-1 ring-black/5">
        <Thumb p={p} />
      </div>
      <div className="mt-3">
        <h3 className="font-semibold text-neutral-900 group-hover:text-[var(--accent)]">{p.title}</h3>
        <p className="mt-1 text-sm text-neutral-600">{p.oneLine}</p>
        <p className="mt-1 font-mono text-xs text-neutral-400">{p.period}</p>
      </div>
    </>
  );
  const cls = 'group block !no-underline';
  return p.external ? (
    <a href={p.external} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={`${root}/projects/${p.slug}/`} className={cls}>
      {inner}
    </Link>
  );
}

export function Header({ c, href }: { c: Content; href: string }) {
  return (
    <nav className="mb-10 flex items-center justify-between text-sm">
      <Link href={c.root || '/'} className="font-semibold !text-neutral-900 !no-underline">
        {c.name}
      </Link>
      <Link href={href}>{c.switchLabel}</Link>
    </nav>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-lg font-semibold tracking-tight text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

function Rows({ rows, w = 'w-32' }: { rows: [string, ReactNode, ReactNode?][]; w?: string }) {
  return (
    <ul className="space-y-2 text-[0.94rem] text-neutral-700">
      {rows.map(([k, v, n], i) => (
        <li key={i} className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
          <span className={`${w} shrink-0 font-mono text-sm leading-6 text-neutral-400`}>{k}</span>
          <span>
            {v}
            {n && <span className="block text-sm text-neutral-500">{n}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Footer({ c }: { c: Content }) {
  return (
    <footer className="mt-20 border-t border-neutral-200 pt-6 text-sm text-neutral-500">
      {c.footer} · <a href="mailto:gakuto0177@gmail.com">gakuto0177@gmail.com</a>
    </footer>
  );
}

export default function Home({ c }: { c: Content }) {
  const other = c.lang === 'ja' ? '/en/' : '/';
  return (
    <main lang={c.lang} className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-10 flex justify-end text-sm">
        <Link href={other}>{c.switchLabel}</Link>
      </nav>

      <header className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
        <div className="flex-1">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">{c.name}</h1>
          {c.subName && <p className="mt-1 text-neutral-500">{c.subName}</p>}
          {c.bio.map((p, i) => (
            <p key={i} className="mt-4 max-w-2xl text-neutral-700">
              {p}
            </p>
          ))}
          <p className="mt-4 text-sm">
            <a href="mailto:gakuto0177@gmail.com">Email</a>
            <span className="mx-2 text-neutral-300">/</span>
            <a href="https://github.com/morigakuto" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>
        <Image
          src="/profile.png"
          alt={c.name}
          width={1506}
          height={1484}
          priority
          className="h-28 w-28 rounded-full object-cover ring-1 ring-black/5 sm:h-36 sm:w-36"
        />
      </header>

      <Section title={c.ui.projects}>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {c.projects.map((p) => (
            <Card key={p.slug} p={p} root={c.root} />
          ))}
        </div>
      </Section>

      <Section title={c.ui.research}>
        <h3 className="font-semibold text-neutral-900">{c.research.title}</h3>
        <p className="mt-2 max-w-3xl text-neutral-700">{c.research.overview}</p>
      </Section>

      <Section title={c.ui.honors}>
        <Rows rows={c.honors} w="w-20" />
      </Section>

      <Section title={c.ui.education}>
        <Rows rows={c.education} />
      </Section>

      <Section title={c.ui.skills}>
        <dl className="space-y-1.5 text-[0.94rem]">
          {c.skills.map(([k, v]) => (
            <div key={k} className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="w-40 shrink-0 text-neutral-400">{k}</dt>
              <dd className="text-neutral-700">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Footer c={c} />
    </main>
  );
}

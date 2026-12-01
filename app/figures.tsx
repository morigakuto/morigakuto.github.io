// Figures for project pages, styled after research project pages:
// a row of key numbers, a pipeline, a paper-vs-mine table and a timeline of attempts.

export type Stat = { value: string; label: string };

export function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-neutral-200 ring-1 ring-neutral-200 sm:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="bg-white px-4 py-3">
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-xl font-semibold tracking-tight text-neutral-900 tabular-nums">{s.value}</dd>
          <dd className="mt-0.5 text-xs leading-snug text-neutral-500">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export type FlowStep = { title: string; lines: string[]; accent?: boolean };

export function Flow({ steps, feedback }: { steps: FlowStep[]; feedback?: string }) {
  return (
    <figure className="mt-5">
      <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col sm:flex-1 sm:flex-row sm:items-center">
            <div
              className={`h-full flex-1 rounded-md px-3 py-2.5 ring-1 ${
                s.accent ? 'bg-[#eef4fb] ring-[#1a5fb4]/25' : 'bg-neutral-50 ring-neutral-200'
              }`}
            >
              <p className="text-sm font-semibold text-neutral-900">{s.title}</p>
              {s.lines.map((l) => (
                <p key={l} className="mt-1 text-xs leading-snug text-neutral-600">
                  {l}
                </p>
              ))}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="self-center py-0.5 text-neutral-400 sm:px-1.5 sm:py-0">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      {feedback && (
        <p className="mt-2 rounded-md border border-dashed border-neutral-300 px-3 py-2 text-xs leading-snug text-neutral-600">
          <span aria-hidden className="mr-1 text-neutral-400">↺</span>
          {feedback}
        </p>
      )}
    </figure>
  );
}

export type Kind = 'paper' | 'adapt' | 'own' | 'todo';

const kindStyle: Record<Kind, string> = {
  paper: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20',
  adapt: 'bg-sky-50 text-sky-800 ring-sky-600/20',
  own: 'bg-violet-50 text-violet-800 ring-violet-600/20',
  todo: 'bg-neutral-100 text-neutral-600 ring-neutral-400/30',
};

export type CompareRow = { item: string; paper: string; mine: string; kind: Kind };

export function CompareTable({
  head,
  rows,
  kinds,
}: {
  head: [string, string, string];
  rows: CompareRow[];
  kinds: Record<Kind, string>;
}) {
  return (
    <div className="mt-5 overflow-hidden rounded-lg ring-1 ring-neutral-200">
      <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
        <thead className="bg-neutral-50 text-neutral-500">
          <tr>
            <th className="w-[22%] px-2.5 py-2 font-medium sm:px-3">{head[0]}</th>
            <th className="w-[33%] px-2.5 py-2 font-medium sm:px-3">{head[1]}</th>
            <th className="px-2.5 py-2 font-medium sm:px-3">{head[2]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} className="border-t border-neutral-200 align-top">
              <th scope="row" className="px-2.5 py-2 font-medium text-neutral-900 sm:px-3">
                {r.item}
              </th>
              <td className="px-2.5 py-2 text-neutral-600 sm:px-3">{r.paper}</td>
              <td className="px-2.5 py-2 text-neutral-800 sm:px-3">
                <span
                  className={`mb-1 inline-block rounded px-1.5 py-px text-[11px] font-medium ring-1 ring-inset ${kindStyle[r.kind]}`}
                >
                  {kinds[r.kind]}
                </span>
                <span className="block">{r.mine}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type Milestone = { stage: string; result: string; text: string; ng?: boolean };

export function Timeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="mt-5 border-l border-neutral-200 pl-5">
      {items.map((m, i) => (
        <li key={m.stage} className={`relative ${i > 0 ? 'mt-5' : ''}`}>
          <span
            aria-hidden
            className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
              m.ng ? 'bg-amber-500' : i === items.length - 1 || items[i + 1]?.ng ? 'bg-[#1a5fb4]' : 'bg-neutral-300'
            }`}
          />
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-medium text-neutral-900">{m.stage}</span>
            <span
              className={`font-mono text-sm tabular-nums ${m.ng ? 'text-amber-700' : 'text-[var(--accent)]'}`}
            >
              {m.result}
            </span>
          </p>
          <p className="mt-1 text-sm text-neutral-600">{m.text}</p>
        </li>
      ))}
    </ol>
  );
}

export type ClipItem = { src: string; poster: string; title: string; caption: string };

export function Clips({ items }: { items: ClipItem[] }) {
  return (
    <div className="mt-5 space-y-6">
      {items.map((c) => (
        <figure key={c.src}>
          <video
            src={c.src}
            poster={c.poster}
            autoPlay
            loop
            muted
            playsInline
            className="block w-full rounded-lg ring-1 ring-black/5"
          />
          <figcaption className="mt-2 text-sm text-neutral-500">
            <span className="font-medium text-neutral-800">{c.title}</span> {c.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

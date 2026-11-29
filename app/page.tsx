import Image from 'next/image';

type Media = { video: string; poster: string; hover?: string; alt: string };

type Entry = {
  title: string;
  meta: string;
  period: string;
  summary: string;
  details?: string[];
  tags?: string[];
  links?: { label: string; href?: string }[];
  media?: Media;
};

const news: [string, string][] = [
  ['2026.11', 'Joined a GENIAC-PRIZE 2026 team (Theme 2, robot manipulation with foundation models); preliminary round in progress.'],
  ['2026.11', 'Vision-only racing agent completed ~45 laps solo in AWSIM; multi-car racing not yet safe, so not submitted.'],
  ['2026.10', 'Started the 7th Kibo Robot Programming Challenge (JAXA).'],
  ['2026.04', 'Started my master’s at CINAPS Lab, Kobe University.'],
  ['2026.03', 'Started a student internship in humanoid robotics.'],
];

const research: Entry[] = [
  {
    title: 'Relational object search in unknown indoor scenes',
    meta: 'Master’s research, CINAPS Lab',
    period: '2026 –',
    summary:
      'A robot told “go to the chair closest to the bed” must explore an unseen house and decide when it has seen enough to be sure.',
    details: [
      'Built the task set and evaluation on habitat-sim with HSSD scenes; methods combine an open-vocabulary detector (YOLO-World) with a VLM verifier (Qwen).',
      'Proposed method models the chance that an unseen object would overturn the current answer (Poisson point process) and uses it to choose where to look and when to stop. With ground-truth detection, success rose from 0.61 to 0.91 at about half the steps of exhaustive exploration.',
      'Ablations show most of the gain comes from a geometric rule, and real detectors keep every method near 0.25 — the current focus.',
    ],
    tags: ['habitat-sim', 'YOLO-World', 'Qwen-VL', 'PPP / PMBM'],
    media: {
      video: '/img/setnav.mp4',
      poster: '/img/setnav.jpg',
      alt: 'Top-down trajectory of the agent searching for the object closest to the anchor',
    },
  },
];

const projects: Entry[] = [
  {
    title: 'Vision-only racing agent for AWSIM',
    meta: 'Automotive AI Challenge 2026, End-to-End division · personal project',
    period: '2026.8 – 11',
    summary:
      'Re-implemented the champion-level Gran Turismo agent (recurrent asymmetric QR-SAC, Lee et al.) for a racing kart that sees only a 64×64 camera image.',
    details: [
      'AWSIM runs only in real time, so I built a fast GPU surrogate that re-renders the track mesh and the 3D Gaussian Splatting backdrop extracted from the AWSIM build (hover the video to compare).',
      'Adapting the encoder on ~78k real/rendered pairs removed the last wall contacts: about 45 laps solo in AWSIM without stopping.',
      'Multi-car racing did not reach a safe level, so I did not submit; traced the rear-end collisions to opponent start placement in the surrogate.',
    ],
    tags: ['PyTorch', 'QR-SAC', 'ROS 2', 'AWSIM', 'nvdiffrast', 'gsplat'],
    links: [{ label: 'code private; details on request' }],
    media: {
      video: '/img/awsim.mp4',
      poster: '/img/awsim.jpg',
      hover: '/img/awsim_pairs.png',
      alt: 'Onboard camera of the learned policy driving in AWSIM',
    },
  },
  {
    title: 'GENIAC-PRIZE 2026, Theme 2',
    meta: 'Team member, evaluation environment group',
    period: '2026.11 –',
    summary: 'Code-as-policy robot manipulation with open-weight models across Robosuite, LIBERO and BEHAVIOR.',
    details: [
      'Took on the BEHAVIOR environment (Isaac Sim), which carries the highest score per task but which no one on the team could run: set it up on a GPU VM, connected it to remote evaluation, and found the issues blocking it. It now runs in the team benchmark, and my agent solved two of its tasks.',
    ],
    tags: ['BEHAVIOR', 'Isaac Sim', 'LIBERO', 'VLM'],
  },
  {
    title: 'Kibo Robot Programming Challenge (7th)',
    meta: 'JAXA · team member, attitude control',
    period: '2026.10 –',
    summary:
      'Fixed a quaternion misuse in the sample controller, built a shared evaluation harness, and implemented synchronized trajectory tracking: from 82.7 to an average of 205.9 points on the Very Hard web simulator.',
    details: ['Set up mentor pairs and a seven-week curriculum so every member can understand and extend the controller.'],
    tags: ['ROS', 'Gazebo', 'Docker'],
  },
  {
    title: 'UCSD ECE276A / ECE276B (self-study)',
    meta: 'Sensing & Estimation · Planning & Learning in Robotics',
    period: '2024',
    summary: 'Particle filters, visual-inertial odometry and SLAM; motion planning, reinforcement learning and MPC.',
    links: [
      { label: 'ECE276A', href: 'https://github.com/morigakuto/ECE276A' },
      { label: 'ECE276B', href: 'https://github.com/morigakuto/ECE276B' },
    ],
  },
];

const experience: Entry[] = [
  {
    title: 'Student intern, humanoid robotics',
    meta: 'Robotics startup',
    period: '2026.3 –',
    summary:
      'Reinforcement learning for the Unitree G1 (whole-body motion tracking from video, locomotion; PPO, Isaac Lab, MuJoCo sim-to-sim) and imitation learning (teleoperated SO-ARM data collection and on-robot inference; ACT).',
    tags: ['Isaac Lab', 'MuJoCo', 'PPO', 'ACT', 'LeRobot'],
  },
];

const honors: [string, React.ReactNode][] = [
  [
    '2024',
    <>
      3rd place, Japan preliminary round, JAXA Kibo Robot Programming Challenge (team “Hyperion”) ·{' '}
      <a href="https://humans-in-space.jaxa.jp/biz-lab/news/detail/004818.html" target="_blank" rel="noopener noreferrer">
        JAXA news
      </a>
    </>,
  ],
];

const education: [string, string, string][] = [
  ['2026.4 – 2028.3', 'M.Eng., Graduate School of System Informatics, Kobe University', 'CINAPS Lab (expected March 2028)'],
  ['2021.4 – 2026.3', 'B.Eng., Computer Science and Systems Engineering, Kobe University', ''],
];

const skills: [string, string][] = [
  ['ML / RL', 'PyTorch, SAC / PPO, imitation learning (ACT), VLM / VLA (Qwen, π0.5)'],
  ['Robotics / sim', 'ROS / ROS 2, AWSIM, Isaac Lab / Isaac Sim, MuJoCo, habitat-sim'],
  ['Languages / tools', 'Python, TypeScript, C++ and Java (coursework), Docker, Git, Claude Code'],
];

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

function EntryRow({ e }: { e: Entry }) {
  return (
    <article className="flex flex-col gap-4 sm:flex-row sm:gap-6">
      {e.media && (
        <div className="shrink-0">
          <MediaBox media={e.media} />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-neutral-900">{e.title}</h3>
        <p className="mt-0.5 text-sm text-neutral-500">
          <span className="italic">{e.meta}</span> · {e.period}
        </p>
        <p className="mt-2 text-neutral-700">{e.summary}</p>
        {e.details && (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.94rem] text-neutral-600">
            {e.details.map((d) => (
              <li key={d}>{d}</li>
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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="mb-6 text-xl font-semibold tracking-tight text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

function DatedList({ rows }: { rows: [string, React.ReactNode][] }) {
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

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <header className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">Gakuto Mori</h1>
          <p className="mt-5 text-neutral-700">
            I am a master’s student at{' '}
            <a href="https://cinapslab.com" target="_blank" rel="noopener noreferrer">
              CINAPS Lab
            </a>
            , Kobe University, working on robots that learn to act from their own sensors: reinforcement learning for
            autonomous driving and humanoids, imitation learning, and vision-language models for embodied navigation.
          </p>
          <p className="mt-3 text-neutral-700">
            I care about measuring the gap between simulation and the real target, and about keeping “trained”,
            “evaluated” and “confirmed on the real system” apart.
          </p>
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
          alt="Gakuto Mori"
          width={1506}
          height={1484}
          priority
          className="h-36 w-36 rounded-full object-cover ring-1 ring-black/5 sm:h-40 sm:w-40"
        />
      </header>

      <Section title="News">
        <DatedList rows={news} />
      </Section>

      <Section title="Research">
        <div className="space-y-10">
          {research.map((e) => (
            <EntryRow key={e.title} e={e} />
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="space-y-10">
          {projects.map((e) => (
            <EntryRow key={e.title} e={e} />
          ))}
        </div>
      </Section>

      <Section title="Experience">
        <div className="space-y-10">
          {experience.map((e) => (
            <EntryRow key={e.title} e={e} />
          ))}
        </div>
      </Section>

      <Section title="Honors">
        <DatedList rows={honors} />
      </Section>

      <Section title="Education">
        <ul className="space-y-3 text-[0.94rem] text-neutral-700">
          {education.map(([d, t, n]) => (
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

      <Section title="Skills">
        <dl className="space-y-1.5 text-[0.94rem]">
          {skills.map(([k, v]) => (
            <div key={k} className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="w-32 shrink-0 text-neutral-400">{k}</dt>
              <dd className="text-neutral-700">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <footer className="mt-16 border-t border-neutral-200 pt-6 text-sm text-neutral-500">
        Looking for internships and full-time positions (graduating March 2028) in robot learning and autonomous
        driving · <a href="mailto:gakuto0177@gmail.com">gakuto0177@gmail.com</a>
      </footer>
    </main>
  );
}

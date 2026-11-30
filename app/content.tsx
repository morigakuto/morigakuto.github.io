import type { ReactNode } from 'react';

export type Media = { video: string; poster: string; hover?: string; alt: string };

export type Entry = {
  title: string;
  href?: string;
  meta: ReactNode;
  period: string;
  summary: ReactNode;
  details?: ReactNode[];
  tags?: string[];
  links?: { label: string; href?: string }[];
  media?: Media;
};

export type Content = {
  lang: 'ja' | 'en';
  switchLabel: string;
  switchHref: string;
  name: string;
  bio: ReactNode[];
  headings: Record<'news' | 'research' | 'projects' | 'experience' | 'honors' | 'education' | 'skills', string>;
  news: [string, ReactNode][];
  research: Entry[];
  projects: Entry[];
  experience: Entry[];
  honors: [string, ReactNode][];
  education: [string, string, string][];
  skills: [string, string][];
  footer: string;
};

const ext = (href: string, label: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

// Official pages (checked 2026-11-30).
const url = {
  labJa: 'https://cinapslab.com/jp/',
  labEn: 'https://cinapslab.com/',
  tron: 'https://tron.tokyo/',
  jsae: 'https://www.jsae.or.jp/jaaic/index/',
  gt7: 'https://doi.org/10.1109/LRA.2025.3560873',
  elegnt: 'https://arxiv.org/abs/2501.12493',
  geniac: 'https://geniac-prize.nedo.go.jp/theme2/',
  kiboRpc: 'https://humans-in-space.jaxa.jp/biz-lab/kuoa/kibo-rpc/',
  kibo6Prelim: 'https://humans-in-space.jaxa.jp/biz-lab/news/detail/004818.html',
  kibunRepo: 'https://github.com/morigakuto/kibun-arm',
};

const awsimMedia: Media = {
  video: '/img/awsim.mp4',
  poster: '/img/awsim.jpg',
  hover: '/img/awsim_pairs.png',
  alt: 'Onboard camera of the learned policy driving in AWSIM',
};

const tags = {
  awsim: ['PyTorch', 'QR-SAC', 'ROS 2', 'AWSIM', 'nvdiffrast', 'gsplat'],
  kibun: ['SO-101', 'LeRobot', 'ACT', 'SmolVLA'],
  fovea: ['event camera', 'active perception'],
  geniac: ['BEHAVIOR', 'Isaac Sim', 'LIBERO', 'Robosuite'],
  kibo: ['ROS', 'Gazebo', 'Docker'],
  intern: ['Isaac Lab', 'MuJoCo', 'PPO', 'ACT', 'LeRobot'],
};

export const ja: Content = {
  lang: 'ja',
  switchLabel: 'English',
  switchHref: '/en',
  name: '森 楽人',
  bio: [
    <>
      神戸大学大学院 システム情報学研究科 修士1年（{ext(url.labJa, 'CINAPS')}）。
      研究では、視覚言語モデルによる物体認識の不確かさを考慮した Vision-Language Navigation に取り組んでいます。
    </>,
    <>
      研究のほかに、{ext(url.tron, 'トロン株式会社')}でヒューマノイドの強化学習と模倣学習に携わり、自動運転AIチャレンジ、GENIAC-PRIZE、「きぼう」ロボットプログラミング競技会にも参加しています。
    </>,
  ],
  headings: {
    news: '近況',
    research: '研究',
    projects: 'プロジェクト',
    experience: 'インターン',
    honors: '受賞',
    education: '学歴',
    skills: 'スキル',
  },
  news: [
    ['2026.11', 'GENIAC-PRIZE 2026 テーマ2の必須課題予選にチームで参加しています。'],
    ['2026.11', '自動運転AIチャレンジ2026向けに作った、カメラだけで走るレーシングカートAIの開発を区切りました（複数台走行が安全な水準に届かず、提出は見送り）。'],
    ['2026.10', '第7回「きぼう」ロボットプログラミング競技会に参加しています。'],
    ['2026.08', 'トロン社内ハッカソンで、SO-101アームのデモ「きぶんのあるアーム」を作りました。'],
    ['2026.04', '神戸大学大学院 システム情報学研究科に進学しました。'],
    ['2026.03', 'トロン株式会社でインターンを始めました。'],
    ['2025.07', '第6回「きぼう」ロボットプログラミング競技会の日本国内予選で3位になりました。'],
  ],
  research: [
    {
      title: '視覚言語モデルによる物体認識の不確かさを考慮した Vision-Language Navigation',
      meta: '修士研究',
      period: '2026 –',
      summary:
        '「ベッドに一番近い椅子」のような指示を受けたロボットが、初めて入る屋内で目的の物体を探し当てる問題を扱っています。視覚言語モデルによる物体認識には見落としや誤りがあるため、その不確かさを考慮して、どこを見に行くか、いつ答えを確定するかを決める方法を研究しています。',
    },
  ],
  projects: [
    {
      title: 'カメラだけで走るレーシングカートAI',
      href: url.jsae,
      meta: '自動運転AIチャレンジ2026（End to End AI部門の課題）・個人',
      period: '2026.8 – 11',
      summary: (
        <>
          グランツーリスモ7で、カメラ画像と車載センサだけでゲーム内のAIドライバーを上回った強化学習エージェント（
          {ext(url.gt7, 'Lee, Seno, Tai ほか, IEEE RA-L 2025')}）を、AWSIM上のレーシングカート向けに作り直しました。入力は64×64のカメラ画像と車速・舵角だけです。
        </>
      ),
      details: [
        'AWSIMは実時間でしか動かないため、学習用に高速なシミュレータを自作しました。AWSIMのビルドからコースのメッシュと3D Gaussian Splattingの背景を取り出し、GPUで描き直しています。動画にカーソルを合わせると、AWSIMの画像と自作シミュレータの画像を見比べられます。',
        'AWSIMの画像と描き直した画像の組、約7.8万組で画像エンコーダを調整し、壁への接触をなくしました。AWSIM上で、止まらずに単独で約45周を走りました。',
        '一方で、複数台での走行は安全と言える水準に届かず、提出は見送りました。後続車が追突する原因は、自作シミュレータでの相手車の初期配置にあると突き止めています。',
      ],
      tags: tags.awsim,
      links: [{ label: 'コードは非公開です。詳しくはお問い合わせください' }],
      media: awsimMedia,
    },
    {
      title: 'きぶんのあるアーム',
      href: url.kibunRepo,
      meta: 'トロン社内ハッカソン',
      period: '2026.8',
      summary:
        '手をかざすと気づいてこちらを見上げ、寄ってきて頬ずりするSO-101アームです。その「親しみ」をプログラムには書かず、リーダーアームで私が演じてみせた動きを模倣学習させるだけで再現しようとしました。',
      details: [
        <>
          Appleの研究 {ext(url.elegnt, 'ELEGNT（DIS 2025）')}
          が手作業で設計した「機能だけの動き」と「感情を表す動き」の2条件を、学習した方策で再現する設計です。
        </>,
        'テレオペでのデータ収集、ACTとSmolVLAの学習、実機での推論までを一人で組みました。',
      ],
      tags: tags.kibun,
      links: [{ label: 'GitHub', href: url.kibunRepo }],
    },
    {
      title: 'イベントカメラを周辺視に使う',
      meta: '授業のプロジェクト',
      period: '2026.10 –',
      summary:
        '人の目が中心だけを細かく見て、周りでは動きだけを捉えているのにならい、「高解像度のRGBカメラで注視する領域」と「広角のイベントカメラによる周辺の監視」を組み合わせて、どこを見るかを選ぶ仕組みを試しています。シミュレーションでの検証中で、まだ成果と言える結果は出ていません。',
      tags: tags.fovea,
    },
    {
      title: 'GENIAC-PRIZE 2026 テーマ2',
      href: url.geniac,
      meta: '「フィジカルAIに向けた開発者育成（学生）のための公開型の基盤モデル開発」・チームメンバー',
      period: '2026.11 –',
      summary:
        'オープンなモデルを使い、ロボットを動かすコードを生成させて、Robosuite・LIBERO・BEHAVIOR の操作タスクを解く課題にチームで取り組んでいます。',
      details: [
        '私は BEHAVIOR（Isaac Sim）を担当しました。1タスクあたりの配点は最も高いのに、チームの誰も動かせていなかった環境です。GPUサーバへの構築、リモート評価との接続、動作の制約の計測、動かない原因の特定までを行い、チームのベンチマークに組み込みました。自分のエージェントで2タスクを解いています。',
      ],
      tags: tags.geniac,
    },
    {
      title: '第7回「きぼう」ロボットプログラミング競技会',
      href: url.kiboRpc,
      meta: 'JAXA・チームメンバー（姿勢制御）',
      period: '2026.10 –',
      summary:
        '国際宇宙ステーションのロボット Astrobee をプログラムで動かす競技です。配布されたサンプルの制御にあったクォータニオンの扱いの誤りを見つけ、チーム共通の評価環境を作り、軌道追従の制御を実装しました。Webシミュレータの最難関設定（Very Hard）での得点は、82.7点から平均205.9点になりました。',
      details: ['メンバー全員が制御を理解して手を入れられるよう、2人1組のメンター制と7週間の学習計画を作りました。'],
      tags: tags.kibo,
    },
    {
      title: 'UCSD ECE276A / ECE276B の自習',
      meta: 'Sensing & Estimation / Planning & Learning in Robotics',
      period: '2024',
      summary: 'UCSDの公開講義の課題を自分で解きました。パーティクルフィルタ、Visual-Inertial Odometry、SLAM、経路計画、強化学習、MPCを扱っています。',
      links: [
        { label: 'ECE276A', href: 'https://github.com/morigakuto/ECE276A' },
        { label: 'ECE276B', href: 'https://github.com/morigakuto/ECE276B' },
      ],
    },
  ],
  experience: [
    {
      title: 'トロン株式会社',
      href: url.tron,
      meta: 'インターン生',
      period: '2026.3 –',
      summary:
        'Unitree G1 の強化学習（動画から取り出した全身の動きの追従、歩行。PPO、Isaac Lab、MuJoCoでのsim-to-sim）と、模倣学習（SO-ARMのテレオペによるデータ収集と実機での推論、ACT）を担当しています。',
      tags: tags.intern,
    },
  ],
  honors: [
    [
      '2025.07',
      <>
        第6回「きぼう」ロボットプログラミング競技会 日本国内予選 3位（神戸大学チーム「Hyperion」、画像認識を担当）・
        {ext(url.kibo6Prelim, 'JAXAの開催報告')}
      </>,
    ],
  ],
  education: [
    ['2026.4 – 2028.3', '神戸大学大学院 システム情報学研究科 博士課程前期課程', 'CINAPS（2028年3月 修了予定）'],
    ['2021.4 – 2026.3', '神戸大学 工学部 情報知能工学科', ''],
  ],
  skills: [
    ['機械学習・強化学習', 'PyTorch、SAC・PPO、模倣学習（ACT）、VLM・VLA（Qwen、π0.5）'],
    ['ロボット・シミュレータ', 'ROS / ROS 2、AWSIM、Isaac Lab / Isaac Sim、MuJoCo、habitat-sim、LeRobot'],
    ['言語・ツール', 'Python、TypeScript、C++・Java（授業で使用）、Docker、Git、Claude Code'],
  ],
  footer: '2028年3月修了予定です。ロボット学習・自動運転の分野で、インターンと新卒採用の機会を探しています。',
};

export const en: Content = {
  lang: 'en',
  switchLabel: '日本語',
  switchHref: '/',
  name: 'Gakuto Mori',
  bio: [
    <>
      I am a first-year master’s student at {ext(url.labEn, 'CINAPS')}, Graduate School of System Informatics, Kobe
      University. My research is on Vision-Language Navigation that accounts for the uncertainty of object recognition by
      vision-language models.
    </>,
    <>
      Outside research, I work on reinforcement and imitation learning for humanoids at {ext(url.tron, 'TRON K.K.')},
      and take part in the Automotive AI Challenge, GENIAC-PRIZE and the Kibo Robot Programming Challenge.
    </>,
  ],
  headings: {
    news: 'News',
    research: 'Research',
    projects: 'Projects',
    experience: 'Experience',
    honors: 'Honors',
    education: 'Education',
    skills: 'Skills',
  },
  news: [
    ['2026.11', 'Competing with a team in the required-task preliminary of GENIAC-PRIZE 2026, Theme 2.'],
    ['2026.11', 'Wrapped up the vision-only racing kart agent for the Automotive AI Challenge 2026 (not submitted: multi-car racing did not reach a safe level).'],
    ['2026.10', 'Competing in the 7th Kibo Robot Programming Challenge.'],
    ['2026.08', 'Built “an arm with a mood” on an SO-101 at a TRON internal hackathon.'],
    ['2026.04', 'Started my master’s at the Graduate School of System Informatics, Kobe University.'],
    ['2026.03', 'Joined TRON K.K. as an intern.'],
    ['2025.07', '3rd place in the Japan national preliminary of the 6th Kibo Robot Programming Challenge.'],
  ],
  research: [
    {
      title: 'Vision-Language Navigation Accounting for the Uncertainty of Object Recognition by Vision-Language Models',
      meta: 'Master’s research',
      period: '2026 –',
      summary:
        'A robot told “go to the chair closest to the bed” must find that object in a house it has never seen. Because object recognition by vision-language models misses and mistakes things, I study how to account for that uncertainty when choosing where to look next and when to commit to an answer.',
    },
  ],
  projects: [
    {
      title: 'Vision-only racing kart agent',
      href: url.jsae,
      meta: 'Automotive AI Challenge 2026 (End to End AI task) · personal project',
      period: '2026.8 – 11',
      summary: (
        <>
          Rebuilt the champion-level vision-based racing agent from Gran Turismo 7 (
          {ext(url.gt7, 'Lee, Seno, Tai et al., IEEE RA-L 2025')}) for a racing kart in AWSIM. The policy sees only a
          64×64 camera image plus speed and steering.
        </>
      ),
      details: [
        'AWSIM runs only in real time, so I built a fast training simulator that re-renders, on the GPU, the track mesh and the 3D Gaussian Splatting backdrop extracted from the AWSIM build. Hover the video to compare the two.',
        'Adapting the image encoder on ~78k AWSIM/re-rendered image pairs removed the last wall contacts: about 45 laps solo in AWSIM without stopping.',
        'Multi-car racing did not reach a safe level, so I did not submit; I traced the rear-end collisions to opponent start placement in my simulator.',
      ],
      tags: tags.awsim,
      links: [{ label: 'code private; details on request' }],
      media: awsimMedia,
    },
    {
      title: 'An arm with a mood',
      href: url.kibunRepo,
      meta: 'TRON internal hackathon',
      period: '2026.8',
      summary:
        'An SO-101 arm that notices your hand, looks up at you, comes over and nuzzles it. The affection is not written in code; the arm only imitates movements I acted out on the leader arm.',
      details: [
        <>
          Designed to reproduce, with learned policies, the functional and expressive conditions that Apple’s{' '}
          {ext(url.elegnt, 'ELEGNT (DIS 2025)')} designed by hand.
        </>,
        'Built the whole pipeline alone: teleoperated data collection, ACT and SmolVLA training, and inference on the real arm.',
      ],
      tags: tags.kibun,
      links: [{ label: 'GitHub', href: url.kibunRepo }],
    },
    {
      title: 'An event camera as peripheral vision',
      meta: 'Course project',
      period: '2026.10 –',
      summary:
        'Following how human eyes see detail only at the centre and mostly motion around it, I am combining a high-resolution RGB fovea with a wide-angle event camera watching the periphery, and selecting where to look. Being tested in simulation; no conclusive results yet.',
      tags: tags.fovea,
    },
    {
      title: 'GENIAC-PRIZE 2026, Theme 2',
      href: url.geniac,
      meta: 'Open foundation-model development for training physical-AI developers (students) · team member',
      period: '2026.11 –',
      summary:
        'With open models, our team generates robot code to solve manipulation tasks in Robosuite, LIBERO and BEHAVIOR.',
      details: [
        'I took on BEHAVIOR (Isaac Sim), the environment with the highest score per task that no one on the team could run: I set it up on a GPU server, connected it to remote evaluation, measured its limits and found what was blocking it, and it now runs in the team benchmark. My agent solved two of its tasks.',
      ],
      tags: tags.geniac,
    },
    {
      title: '7th Kibo Robot Programming Challenge',
      href: url.kiboRpc,
      meta: 'JAXA · team member, attitude control',
      period: '2026.10 –',
      summary:
        'Programming Astrobee, the free-flying robot on the ISS. I found a quaternion error in the sample controller, built a shared evaluation environment, and implemented trajectory tracking: from 82.7 to an average of 205.9 points on the hardest (Very Hard) web-simulator setting.',
      details: ['Set up mentor pairs and a seven-week plan so every member can understand and modify the controller.'],
      tags: tags.kibo,
    },
    {
      title: 'UCSD ECE276A / ECE276B (self-study)',
      meta: 'Sensing & Estimation / Planning & Learning in Robotics',
      period: '2024',
      summary: 'Solved the assignments of the UCSD courses on my own: particle filters, visual-inertial odometry, SLAM, motion planning, reinforcement learning and MPC.',
      links: [
        { label: 'ECE276A', href: 'https://github.com/morigakuto/ECE276A' },
        { label: 'ECE276B', href: 'https://github.com/morigakuto/ECE276B' },
      ],
    },
  ],
  experience: [
    {
      title: 'TRON K.K.',
      href: url.tron,
      meta: 'Intern',
      period: '2026.3 –',
      summary:
        'Reinforcement learning for the Unitree G1 (whole-body motion tracking from video and locomotion; PPO, Isaac Lab, MuJoCo sim-to-sim) and imitation learning (teleoperated SO-ARM data collection and on-robot inference; ACT).',
      tags: tags.intern,
    },
  ],
  honors: [
    [
      '2025.07',
      <>
        3rd place, Japan national preliminary, 6th Kibo Robot Programming Challenge (Kobe University team “Hyperion”,
        image recognition) · {ext(url.kibo6Prelim, 'JAXA report (Japanese)')}
      </>,
    ],
  ],
  education: [
    ['2026.4 – 2028.3', 'M.Eng., Graduate School of System Informatics, Kobe University', 'CINAPS (expected March 2028)'],
    ['2021.4 – 2026.3', 'B.Eng., Department of Computer Science and Systems Engineering, Kobe University', ''],
  ],
  skills: [
    ['ML / RL', 'PyTorch, SAC / PPO, imitation learning (ACT), VLM / VLA (Qwen, π0.5)'],
    ['Robotics / sim', 'ROS / ROS 2, AWSIM, Isaac Lab / Isaac Sim, MuJoCo, habitat-sim, LeRobot'],
    ['Languages / tools', 'Python, TypeScript, C++ and Java (coursework), Docker, Git, Claude Code'],
  ],
  footer:
    'Graduating March 2028. Looking for internships and full-time positions in robot learning and autonomous driving.',
};

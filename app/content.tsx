import type { ReactNode } from 'react';

export type Media = { video: string; poster: string; hover?: string; alt: string };

export type Entry = {
  title: string;
  meta: string;
  period: string;
  summary: string;
  details?: string[];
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
  news: [string, string][];
  research: Entry[];
  projects: Entry[];
  experience: Entry[];
  honors: [string, ReactNode][];
  education: [string, string, string][];
  skills: [string, string][];
  footer: string;
};

const lab = (
  <a href="https://cinapslab.com" target="_blank" rel="noopener noreferrer">
    CINAPS Lab
  </a>
);
const jaxa = 'https://humans-in-space.jaxa.jp/biz-lab/news/detail/004818.html';
const kibunRepo = 'https://github.com/morigakuto/kibun-arm';

const setnavMedia: Media = {
  video: '/img/setnav.mp4',
  poster: '/img/setnav.jpg',
  alt: 'Top-down trajectory of the agent searching for the object closest to the anchor',
};
const awsimMedia: Media = {
  video: '/img/awsim.mp4',
  poster: '/img/awsim.jpg',
  hover: '/img/awsim_pairs.png',
  alt: 'Onboard camera of the learned policy driving in AWSIM',
};
const foveaMedia: Media = {
  video: '/img/fovea.mp4',
  poster: '/img/fovea.jpg',
  alt: 'RGB camera (left) and simulated event camera (right) as a humanoid walks across a kitchen',
};

const tags = {
  setnav: ['habitat-sim', 'YOLO-World', 'Qwen-VL', 'PPP / PMBM'],
  awsim: ['PyTorch', 'QR-SAC', 'ROS 2', 'AWSIM', 'nvdiffrast', 'gsplat'],
  kibun: ['SO-101', 'LeRobot', 'ACT', 'SmolVLA'],
  fovea: ['Isaac Sim', 'event camera', 'active perception'],
  geniac: ['BEHAVIOR', 'Isaac Sim', 'LIBERO', 'VLM'],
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
      神戸大学大学院 システム情報学研究科 修士1年（{lab}）。カメラなど自分のセンサから行動を学ぶロボットに取り組んでいます。主なテーマは、自動運転とヒューマノイドの強化学習、模倣学習、そして身体を持つエージェントのナビゲーションへの視覚言語モデルの応用です。
    </>,
    <>
      シミュレーションと実際の対象との差を測ること、そして「学習した」「評価した」「実システムで確認した」を区別して報告することを大切にしています。
    </>,
  ],
  headings: {
    news: 'News',
    research: '研究',
    projects: 'プロジェクト',
    experience: 'インターン',
    honors: '受賞',
    education: '学歴',
    skills: 'スキル',
  },
  news: [
    ['2026.11', 'GENIAC-PRIZE 2026（テーマ2：基盤モデルによるロボット操作）にチームで参加。予選に取り組み中。'],
    ['2026.11', 'カメラだけで走るレーシングカートのAIが、AWSIMで単独約45周を達成。複数台走行は安全な水準に届かず、提出は見送り。'],
    ['2026.10', '第7回 Kibo ロボットプログラミングチャレンジ（JAXA）に参加。'],
    ['2026.08', 'TRON社内ハッカソンで、SO-101アームに「気分」を持たせる模倣学習デモを制作。'],
    ['2026.04', '神戸大学大学院 CINAPS Lab に進学。'],
    ['2026.03', 'TRON K.K. でヒューマノイドロボットの学生インターンを開始。'],
  ],
  research: [
    {
      title: '未知の屋内環境での関係指示による物体探索',
      meta: '修士研究・CINAPS Lab',
      period: '2026 –',
      summary:
        '「ベッドに一番近い椅子へ行って」と言われたロボットが、初めての家を探索し、「もう十分に見たので答えを確定してよい」と判断するまでを扱う研究です。',
      details: [
        'habitat-sim と HSSD シーンでタスクと評価系を構築。オープン語彙検出器（YOLO-World）とVLMによる検証（Qwen）を組み合わせた手法を比較。',
        '提案手法では、まだ見ていない物体が今の答えを覆す確率をポアソン点過程で見積もり、次に見る場所と探索をやめるタイミングを決める。検出が正しい条件では、成功率が0.61から0.91に上がり、総当たり探索の約半分のステップで済んだ。',
        'アブレーションでは、改善の大部分が幾何的なルールによるものだと分かった。実際の検出器ではどの手法も成功率0.25前後にとどまっており、現在はこれを課題に取り組んでいる。',
      ],
      tags: tags.setnav,
      media: setnavMedia,
    },
  ],
  projects: [
    {
      title: 'カメラだけで走るレーシングAI（AWSIM）',
      meta: '自動運転AIチャレンジ2026 End-to-End部門・個人',
      period: '2026.8 – 11',
      summary:
        'グランツーリスモで人間のチャンピオンに勝ったエージェント（Lee et al., recurrent asymmetric QR-SAC）を、64×64のカメラ画像だけで走るレーシングカート向けに再実装しました。',
      details: [
        'AWSIMは実時間でしか動かないため、高速なGPUサロゲートを自作した。AWSIMのビルドからトラックのメッシュと3D Gaussian Splattingの背景を取り出し、再レンダリングしている（動画にマウスを乗せると、実画像との比較が見られる）。',
        '実画像とレンダリング画像のペア約7.8万組で画像エンコーダを適応させ、壁への接触をなくした。AWSIM上で、止まらずに単独約45周を走った。',
        '複数台走行は安全な水準に届かなかったため、提出は見送った。追突の原因は、サロゲートでの相手車の初期配置にあると突き止めた。',
      ],
      tags: tags.awsim,
      links: [{ label: 'コードは非公開・詳細はお問い合わせください' }],
      media: awsimMedia,
    },
    {
      title: 'きぶんのあるアーム（SO-101）',
      meta: 'TRON 社内ハッカソン',
      period: '2026.8',
      summary:
        '手をかざすと気づいて、こちらを見て、寄ってきてスリスリするアームです。その「親しみ」はコードに書かず、リーダーアームで演じて見せたデモからの模倣学習だけで再現しました。',
      details: [
        'ELEGNT（Apple, DIS’25）の「機能的な動き vs 表現的な動き」の2条件を、手で設計した軌道ではなく学習した方策で再現する設計にした。',
        'テレオペでのデータ収集、ACT と SmolVLA の学習、実機での推論までを一人で構築した。',
      ],
      tags: tags.kibun,
      links: [{ label: 'GitHub', href: kibunRepo }],
    },
    {
      title: 'イベントカメラによる周辺視と注視選択',
      meta: '授業プロジェクト',
      period: '2026.10 –',
      summary:
        '人の中心視と周辺視にならい、「高解像度RGBの中心視＋広角イベントカメラの周辺監視＋注視選択」を Isaac Sim のキッチンで試しました。',
      details: [
        'タスク対象が注視領域に入った割合は、イベント密度だけだと59%（ディストラクタに注視を奪われる）、タスクの事前知識を加えると98%。ただし、カメラ自体が動くとどちらも0%になり、自己運動の補償が未解決。',
      ],
      tags: tags.fovea,
      media: foveaMedia,
    },
    {
      title: 'GENIAC-PRIZE 2026 テーマ2',
      meta: 'チームメンバー・評価環境担当',
      period: '2026.11 –',
      summary: 'オープンウェイトのモデルで、Robosuite・LIBERO・BEHAVIOR にまたがる Code-as-Policy のロボット操作に取り組んでいます。',
      details: [
        'タスクあたりの配点が最も高いのに、チームで誰も動かせていなかった BEHAVIOR 環境（Isaac Sim）を担当した。GPU VM での構築、リモート評価との接続、制約の計測、障害の特定まで行い、チームのベンチマークに組み込んだ。自分のエージェントで2タスクを解いた。',
      ],
      tags: tags.geniac,
    },
    {
      title: '第7回 Kibo ロボットプログラミングチャレンジ',
      meta: 'JAXA・チームメンバー（姿勢制御）',
      period: '2026.10 –',
      summary:
        'サンプル制御器のクォータニオンの誤用を見つけて修正し、共通の評価基盤を作り、同期した軌道追従を実装しました。Web シミュレータ（Very Hard）での得点は、82.7点から平均205.9点に上がりました。',
      details: ['メンターペア制と7週間のカリキュラムを作り、メンバー全員が制御器を理解して拡張できる体制を整えた。'],
      tags: tags.kibo,
    },
    {
      title: 'UCSD ECE276A / ECE276B（自主学習）',
      meta: 'Sensing & Estimation・Planning & Learning in Robotics',
      period: '2024',
      summary: 'パーティクルフィルタ、Visual-Inertial Odometry、SLAM、運動計画、強化学習、MPC。',
      links: [
        { label: 'ECE276A', href: 'https://github.com/morigakuto/ECE276A' },
        { label: 'ECE276B', href: 'https://github.com/morigakuto/ECE276B' },
      ],
    },
  ],
  experience: [
    {
      title: 'ヒューマノイドロボットの学生インターン',
      meta: 'TRON K.K.',
      period: '2026.3 –',
      summary:
        'Unitree G1 の強化学習（動画からの全身モーショントラッキング、歩行。PPO、Isaac Lab、MuJoCo での sim-to-sim）と、模倣学習（SO-ARM のテレオペによるデータ収集と実機推論、ACT）に取り組んでいます。',
      tags: tags.intern,
    },
  ],
  honors: [
    [
      '2024',
      <>
        Kibo ロボットプログラミングチャレンジ 日本予選 3位（チーム「Hyperion」）・
        <a href={jaxa} target="_blank" rel="noopener noreferrer">
          JAXA の記事
        </a>
      </>,
    ],
  ],
  education: [
    ['2026.4 – 2028.3', '神戸大学大学院 システム情報学研究科 修士課程', 'CINAPS Lab（2028年3月修了予定）'],
    ['2021.4 – 2026.3', '神戸大学 工学部 情報知能工学科', ''],
  ],
  skills: [
    ['ML / RL', 'PyTorch、SAC / PPO、模倣学習（ACT）、VLM / VLA（Qwen、π0.5）'],
    ['ロボット / シミュレータ', 'ROS / ROS 2、AWSIM、Isaac Lab / Isaac Sim、MuJoCo、habitat-sim、LeRobot'],
    ['言語 / ツール', 'Python、TypeScript、C++・Java（授業）、Docker、Git、Claude Code'],
  ],
  footer: '2028年3月修了予定。ロボット学習・自動運転分野のインターン、および新卒の機会を探しています。',
};

export const en: Content = {
  lang: 'en',
  switchLabel: '日本語',
  switchHref: '/',
  name: 'Gakuto Mori',
  bio: [
    <>
      I am a master’s student at {lab}, Kobe University, working on robots that learn to act from their own sensors:
      reinforcement learning for autonomous driving and humanoids, imitation learning, and vision-language models for
      embodied navigation.
    </>,
    <>
      I care about measuring the gap between simulation and the real target, and about keeping “trained”, “evaluated”
      and “confirmed on the real system” apart.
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
    ['2026.11', 'Joined a GENIAC-PRIZE 2026 team (Theme 2, robot manipulation with foundation models); preliminary round in progress.'],
    ['2026.11', 'Vision-only racing agent completed ~45 laps solo in AWSIM; multi-car racing not yet safe, so not submitted.'],
    ['2026.10', 'Started the 7th Kibo Robot Programming Challenge (JAXA).'],
    ['2026.08', 'Built an SO-101 arm with a “mood”, learned from acted demonstrations, at a TRON internal hackathon.'],
    ['2026.04', 'Started my master’s at CINAPS Lab, Kobe University.'],
    ['2026.03', 'Started a student internship in humanoid robotics at TRON K.K.'],
  ],
  research: [
    {
      title: 'Relational object search in unknown indoor scenes',
      meta: 'Master’s research, CINAPS Lab',
      period: '2026 –',
      summary:
        'A robot told “go to the chair closest to the bed” must explore an unseen house and decide when it has seen enough to be sure.',
      details: [
        'Built the task set and evaluation on habitat-sim with HSSD scenes; methods combine an open-vocabulary detector (YOLO-World) with a VLM verifier (Qwen).',
        'The proposed method models the chance that an unseen object would overturn the current answer (Poisson point process) and uses it to choose where to look and when to stop. With ground-truth detection, success rose from 0.61 to 0.91 at about half the steps of exhaustive exploration.',
        'Ablations show most of the gain comes from a geometric rule, and real detectors keep every method near 0.25 — the current focus.',
      ],
      tags: tags.setnav,
      media: setnavMedia,
    },
  ],
  projects: [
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
      tags: tags.awsim,
      links: [{ label: 'code private; details on request' }],
      media: awsimMedia,
    },
    {
      title: 'An arm with a mood (SO-101)',
      meta: 'TRON internal hackathon',
      period: '2026.8',
      summary:
        'An arm that notices your hand, looks at you, comes over and nuzzles it — with the affection not written in code but learned purely from demonstrations I acted out on the leader arm.',
      details: [
        'Designed to reproduce the functional-vs-expressive conditions of ELEGNT (Apple, DIS’25) with learned policies instead of hand-designed trajectories.',
        'Built the whole pipeline alone: teleoperated data collection, ACT and SmolVLA training, and inference on the real arm.',
      ],
      tags: tags.kibun,
      links: [{ label: 'GitHub', href: kibunRepo }],
    },
    {
      title: 'Peripheral vision with an event camera',
      meta: 'Course project',
      period: '2026.10 –',
      summary:
        'Inspired by human foveal and peripheral vision: a high-resolution RGB fovea, a wide-angle event camera watching the periphery, and gaze selection, tested in an Isaac Sim kitchen.',
      details: [
        'The task object landed in the gaze region 59% of the time from event density alone (distractors steal the gaze) and 98% with task priors — but 0% for both once the camera itself moves; ego-motion compensation is still open.',
      ],
      tags: tags.fovea,
      media: foveaMedia,
    },
    {
      title: 'GENIAC-PRIZE 2026, Theme 2',
      meta: 'Team member, evaluation environment group',
      period: '2026.11 –',
      summary: 'Code-as-policy robot manipulation with open-weight models across Robosuite, LIBERO and BEHAVIOR.',
      details: [
        'Took on the BEHAVIOR environment (Isaac Sim), which carries the highest score per task but which no one on the team could run: set it up on a GPU VM, connected it to remote evaluation, and found the issues blocking it. It now runs in the team benchmark, and my agent solved two of its tasks.',
      ],
      tags: tags.geniac,
    },
    {
      title: 'Kibo Robot Programming Challenge (7th)',
      meta: 'JAXA · team member, attitude control',
      period: '2026.10 –',
      summary:
        'Fixed a quaternion misuse in the sample controller, built a shared evaluation harness, and implemented synchronized trajectory tracking: from 82.7 to an average of 205.9 points on the Very Hard web simulator.',
      details: ['Set up mentor pairs and a seven-week curriculum so every member can understand and extend the controller.'],
      tags: tags.kibo,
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
  ],
  experience: [
    {
      title: 'Student intern, humanoid robotics',
      meta: 'TRON K.K.',
      period: '2026.3 –',
      summary:
        'Reinforcement learning for the Unitree G1 (whole-body motion tracking from video, locomotion; PPO, Isaac Lab, MuJoCo sim-to-sim) and imitation learning (teleoperated SO-ARM data collection and on-robot inference; ACT).',
      tags: tags.intern,
    },
  ],
  honors: [
    [
      '2024',
      <>
        3rd place, Japan preliminary round, JAXA Kibo Robot Programming Challenge (team “Hyperion”) ·{' '}
        <a href={jaxa} target="_blank" rel="noopener noreferrer">
          JAXA news
        </a>
      </>,
    ],
  ],
  education: [
    ['2026.4 – 2028.3', 'M.Eng., Graduate School of System Informatics, Kobe University', 'CINAPS Lab (expected March 2028)'],
    ['2021.4 – 2026.3', 'B.Eng., Computer Science and Systems Engineering, Kobe University', ''],
  ],
  skills: [
    ['ML / RL', 'PyTorch, SAC / PPO, imitation learning (ACT), VLM / VLA (Qwen, π0.5)'],
    ['Robotics / sim', 'ROS / ROS 2, AWSIM, Isaac Lab / Isaac Sim, MuJoCo, habitat-sim, LeRobot'],
    ['Languages / tools', 'Python, TypeScript, C++ and Java (coursework), Docker, Git, Claude Code'],
  ],
  footer:
    'Looking for internships and full-time positions (graduating March 2028) in robot learning and autonomous driving.',
};

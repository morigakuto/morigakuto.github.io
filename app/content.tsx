import type { ReactNode } from 'react';

export type Lang = 'ja' | 'en';

export type Section = { heading: string; body: ReactNode[] };

export type Project = {
  slug: string;
  title: string;
  oneLine: string;
  period: string;
  context: ReactNode; // event / organisation, shown under the title
  tags: string[];
  thumb?: { video?: string; image?: string; label: string };
  video?: { src: string; poster?: string; hover?: string; portrait?: boolean; caption: string };
  sections: Section[];
  links?: { label: string; href?: string }[];
  external?: string; // card links straight here instead of a detail page
};

export type Content = {
  lang: Lang;
  root: string; // '' for ja, '/en' for en
  switchLabel: string;
  name: string;
  subName?: string;
  bio: ReactNode[];
  ui: { projects: string; research: string; honors: string; education: string; skills: string; back: string };
  projects: Project[];
  research: { title: string; overview: string };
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
  geniac: 'https://geniac-prize.nedo.go.jp/theme2/',
  kiboRpc: 'https://humans-in-space.jaxa.jp/biz-lab/kuoa/kibo-rpc/',
  kibo6Prelim: 'https://humans-in-space.jaxa.jp/biz-lab/news/detail/004818.html',
  ece276a: 'https://github.com/morigakuto/ECE276A',
  ece276b: 'https://github.com/morigakuto/ECE276B',
};

const awsimVideo = { src: '/img/awsim.mp4', poster: '/img/awsim.jpg', hover: '/img/awsim_pairs.png' };

const danceVideo = { src: '/img/g1_dance.mp4', poster: '/img/g1_dance.jpg', portrait: true };

const tags = {
  tron: ['Unitree G1', 'Isaac Lab', 'MuJoCo', 'PPO', 'SO-ARM', 'ACT', 'LeRobot'],
  awsim: ['PyTorch', 'SAC', 'AWSIM', 'ROS 2', '3D Gaussian Splatting'],
  kibo: ['ROS', 'Gazebo', 'Docker'],
  geniac: ['BEHAVIOR', 'Isaac Sim', 'LIBERO', 'Robosuite'],
  fovea: ['event camera', 'active perception'],
  ece: ['Python', 'SLAM', 'motion planning', 'RL'],
};

export const ja: Content = {
  lang: 'ja',
  root: '',
  switchLabel: 'English',
  name: '森 楽人',
  subName: 'Gakuto Mori',
  bio: [
    <>
      神戸大学大学院 システム情報学研究科 修士1年（{ext(url.labJa, 'CINAPS')}）。研究テーマは「視覚言語モデルによる物体認識の不確かさを考慮した
      Vision-Language Navigation」です。{ext(url.tron, 'トロン株式会社')}でインターンをしています。
    </>,
  ],
  ui: { projects: 'プロジェクト', research: '研究', honors: '受賞', education: '学歴', skills: 'スキル', back: '← トップへ' },
  projects: [
    {
      slug: 'tron',
      title: 'トロン株式会社でのインターン',
      oneLine: 'ヒューマノイドの強化学習と、SO-ARMを使った模倣学習',
      period: '2026.3 –',
      context: ext(url.tron, 'トロン株式会社'),
      tags: tags.tron,
      thumb: { video: danceVideo.src, image: danceVideo.poster, label: 'TRON' },
      video: { ...danceVideo, caption: '学習した方策で、Unitree G1 の実機がダンスを踊っている様子です。' },
      sections: [
        {
          heading: 'Unitree G1 の強化学習',
          body: [
            '動画から取り出した人の全身の動きを G1 に真似させる学習と、歩行の学習をしています。Isaac Lab で PPO を使って学習し、MuJoCo に移しても動きが崩れないかを確かめています（sim-to-sim）。ダンスは実機でも踊らせました。',
          ],
        },
        {
          heading: 'SO-ARM を使った模倣学習',
          body: ['リーダーアームでテレオペしてデータを集め、ACT で学習した方策を実機のアームで動かすところまでを担当しました。'],
        },
      ],
    },
    {
      slug: 'awsim-racing',
      title: 'カメラだけで走るレーシングカートAI',
      oneLine: 'AWSIM上で、カメラ画像だけを見て単独約45周',
      period: '2026.8 –',
      context: <>{ext(url.jsae, '自動運転AIチャレンジ2026')}（End to End AI部門の課題）・個人</>,
      tags: tags.awsim,
      thumb: { video: awsimVideo.src, image: awsimVideo.poster, label: 'AWSIM' },
      video: {
        ...awsimVideo,
        caption:
          'AWSIM上の走行。右上は方策が実際に見ている64×64の画像です。カーソルを合わせると、AWSIMの画像（上）と、私が作った独自の学習用シミュレータの画像（下）の比較に切り替わります。',
      },
      sections: [
        {
          heading: '概要',
          body: [
            <>
              グランツーリスモ7で、カメラ画像と車載センサだけで走ってゲーム内のAIドライバーに勝った強化学習エージェントがあります（
              {ext(url.gt7, 'Lee, Seno, Tai ほか, IEEE RA-L 2025')}
              ）。これを、自動運転AIチャレンジのAWSIM上のレーシングカートで作り直しました。方策が見るのは、64×64のカメラ画像と車速・舵角だけです。
            </>,
          ],
        },
        {
          heading: 'やったこと',
          body: [
            '手元ではAWSIMを実時間でしか動かせず、強化学習に必要な量の試行を回せませんでした。そこで、学習用のシミュレータを自分で作りました。配布されているAWSIMのコースの3Dモデルと背景の3D Gaussian Splattingを手元で読み込み、GPUで描き直しています。1枚のGPUで20レースを並列に走らせて学習します。',
            '最初は単純な合成画像で学習しましたが、AWSIMでは1周もできませんでした（11回試して最長87.6 m）。AWSIMの見た目を再現する今の方式に変え、AWSIMと独自シミュレータの画像の組（約7.8万組）で画像の特徴抽出を合わせ込んだところ、壁に当たらなくなりました。',
            'それでも二つのシミュレータの間には差が残ります。そこで、学習中の舵にわざと偏りを加え、ずれた状態から立て直すことも学習させています。',
          ],
        },
        {
          heading: 'シミュレータについて',
          body: [
            'この学習用シミュレータは私が個人で作った独自のもので、自動運転AIチャレンジの公式シミュレータであるAWSIMとは別物です。大会運営が提供・サポートしているものではありません。見た目や車両の挙動にはAWSIMとの差が残っています。このページの周回数は、学習した方策を公式のAWSIM上で走らせて確かめたものです。',
            '配布されているデータをこのように使うことは運営が推奨しているものではないため、手元での学習・研究の範囲にとどめています。運営の方針に従い、シミュレータのコードと、データを読み込むためのスクリプトは公開していません。',
          ],
        },
        {
          heading: '結果',
          body: [
            '1台で走らせると、AWSIM上で止まらずに約45周しました。',
            '複数台で走らせると後ろから追突してしまい、安全と言える水準に届かなかったため、提出は見送りました。原因は、独自シミュレータでの相手車の置き方にあるところまで突き止めています。',
          ],
        },
      ],
      links: [{ label: 'コードは非公開です' }],
    },
    {
      slug: 'kibo-rpc',
      title: '「きぼう」ロボットプログラミング競技会',
      oneLine: '第6回 日本国内予選3位。第7回にも参加中',
      period: '2025 –',
      context: <>JAXA・{ext(url.kiboRpc, '公式ページ')}</>,
      tags: tags.kibo,
      thumb: { label: 'Kibo-RPC' },
      sections: [
        {
          heading: '概要',
          body: ['国際宇宙ステーションの日本実験棟「きぼう」の中で、ロボット Astrobee を動かすプログラムを書いて競う大会です。'],
        },
        {
          heading: '第6回（2025）',
          body: [
            <>
              神戸大学のチーム「Hyperion」で参加し、画像認識を担当しました。日本国内予選で3位でした（
              {ext(url.kibo6Prelim, 'JAXAの開催報告')}）。
            </>,
          ],
        },
        {
          heading: '第7回（2026 –）',
          body: [
            '今回は姿勢制御の担当です。配布されたサンプルのクォータニオンの扱いに誤りがあったので、まずそれを直しました。そのうえで、チーム全員が同じ条件で試せる評価用の環境を用意し、軌道追従の制御を書き直しています。Webシミュレータの一番難しい設定で、82.7点だったスコアが平均205.9点まで上がりました。',
            'メンバーの誰でも制御のコードを触れるように、2人1組で教え合う形で進めています。',
          ],
        },
      ],
    },
    {
      slug: 'geniac',
      title: 'GENIAC-PRIZE 2026 テーマ2',
      oneLine: 'ロボット操作のコードをモデルに書かせる課題に、チームで挑戦中',
      period: '2026.11 –',
      context: ext(url.geniac, 'NEDO'),
      tags: tags.geniac,
      thumb: { label: 'GENIAC' },
      sections: [
        {
          heading: '概要',
          body: [
            'テーマ2は「フィジカルAIに向けた開発者育成（学生）のための公開型の基盤モデル開発」です。チームで、公開されているモデルにロボットを動かすコードを書かせ、Robosuite・LIBERO・BEHAVIOR の操作タスクを解いています。',
          ],
        },
        {
          heading: '担当',
          body: [
            'BEHAVIOR（Isaac Sim）の担当です。1タスクの配点が一番高いのに、チームの誰も動かせていませんでした。GPUサーバに環境を作り、チームの評価の仕組みにつなぎ、動かない原因を一つずつ潰して、チームのベンチマークで回せるようにしました。今のところ、自分のエージェントで2タスクが解けています。',
          ],
        },
      ],
    },
    {
      slug: 'event-camera',
      title: 'イベントカメラを周辺視に使う',
      oneLine: '人の目の中心視・周辺視をまねて、どこを見るかを選ぶ',
      period: '2026.10 –',
      context: '授業のプロジェクト',
      tags: tags.fovea,
      thumb: { label: 'Event camera' },
      sections: [
        {
          heading: '概要',
          body: [
            '人の目は中心だけを細かく見て、周りでは主に動きを捉えています。これをまねて、高解像度のRGBカメラでどこを見るかを、広角のイベントカメラで捉えた周りの動きから選ぶ仕組みを試しています。今はシミュレーションで検証している段階で、成果と言える結果はまだ出ていません。',
          ],
        },
      ],
    },
    {
      slug: 'ece276',
      title: 'UCSD ECE276A / B の自習',
      oneLine: '状態推定・SLAM・経路計画・強化学習の課題を自力で解いた',
      period: '2024',
      context: 'UCSDの公開講義',
      tags: tags.ece,
      thumb: { label: 'ECE276' },
      sections: [],
      external: url.ece276a,
    },
  ],
  research: {
    title: '視覚言語モデルによる物体認識の不確かさを考慮した Vision-Language Navigation',
    overview:
      '「ベッドに一番近い椅子」のような指示を受けたロボットが、初めて入る屋内で目的の物体を探し当てる問題を扱っています。視覚言語モデルによる物体認識には見落としや誤りがあるので、その不確かさを考えに入れて、どこを見に行くか、いつ答えを決めるかを選ぶ方法を研究しています。',
  },
  honors: [
    ['2025.07', <>第6回「きぼう」ロボットプログラミング競技会 日本国内予選 3位（{ext(url.kibo6Prelim, 'JAXAの開催報告')}）</>],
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
  root: '/en',
  switchLabel: '日本語',
  name: 'Gakuto Mori',
  bio: [
    <>
      First-year master’s student at {ext(url.labEn, 'CINAPS')}, Graduate School of System Informatics, Kobe
      University, working on Vision-Language Navigation Accounting for the Uncertainty of Object Recognition by
      Vision-Language Models. Intern at {ext(url.tron, 'TRON K.K.')}
    </>,
  ],
  ui: { projects: 'Projects', research: 'Research', honors: 'Honors', education: 'Education', skills: 'Skills', back: '← Back' },
  projects: [
    {
      slug: 'tron',
      title: 'Internship at TRON K.K.',
      oneLine: 'Reinforcement learning for a humanoid, and imitation learning on SO-ARM',
      period: '2026.3 –',
      context: ext(url.tron, 'TRON K.K.'),
      tags: tags.tron,
      thumb: { video: danceVideo.src, image: danceVideo.poster, label: 'TRON' },
      video: { ...danceVideo, caption: 'The real Unitree G1 dancing with the learned policy.' },
      sections: [
        {
          heading: 'Reinforcement learning for the Unitree G1',
          body: [
            'Training the G1 to follow human whole-body motion extracted from video, and to walk. Policies are trained with PPO in Isaac Lab and checked in MuJoCo to see that the motion holds up (sim-to-sim). The dance also runs on the real robot.',
          ],
        },
        {
          heading: 'Imitation learning with SO-ARM',
          body: ['Collected data by teleoperating with the leader arm, trained ACT, and ran the policy on the real arm.'],
        },
      ],
    },
    {
      slug: 'awsim-racing',
      title: 'Vision-only racing kart agent',
      oneLine: 'About 45 laps solo in AWSIM, from camera images alone',
      period: '2026.8 –',
      context: <>{ext(url.jsae, 'Automotive AI Challenge 2026')} (End to End AI task) · personal project</>,
      tags: tags.awsim,
      thumb: { video: awsimVideo.src, image: awsimVideo.poster, label: 'AWSIM' },
      video: {
        ...awsimVideo,
        caption:
          'Driving in AWSIM. Top right: the 64×64 image the policy actually sees. Hover to compare AWSIM images (top) with the re-render from my own independent training simulator (bottom).',
      },
      sections: [
        {
          heading: 'Overview',
          body: [
            <>
              A reinforcement learning agent beat Gran Turismo 7’s built-in drivers using only camera images and onboard
              sensors ({ext(url.gt7, 'Lee, Seno, Tai et al., IEEE RA-L 2025')}). I rebuilt it for the racing kart in
              AWSIM. The policy sees only a 64×64 camera image plus speed and steering.
            </>,
          ],
        },
        {
          heading: 'What I did',
          body: [
            'On my machine AWSIM could only be run in real time, which was too slow for the number of trials reinforcement learning needs, so I wrote my own training simulator. It loads the track model and the 3D Gaussian Splatting backdrop of the distributed AWSIM course locally and re-renders them on the GPU. Training runs 20 races in parallel on one GPU.',
            'Policies trained on simple synthetic images never finished a lap in AWSIM (best 87.6 m in 11 runs). After switching to the re-rendered images and aligning the image encoder on ~78k AWSIM/re-render pairs, the wall contacts stopped.',
            'A gap between the two simulators still remains, so during training I add a deliberate bias to the steering and have the policy learn to recover from it.',
          ],
        },
        {
          heading: 'About the simulator',
          body: [
            'The training simulator is my own independent work and is separate from AWSIM, the official simulator of the Automotive AI Challenge. It is not provided or supported by the organizers, and its rendering and vehicle behaviour still differ from AWSIM. The lap counts on this page were measured by running the trained policy in the official AWSIM.',
            'Using the distributed data this way is not something the organizers recommend, so I keep it to local learning and research. Following the organizers’ guidance, the simulator code and the scripts that load the data are not published.',
          ],
        },
        {
          heading: 'Results',
          body: [
            'Alone on track, it drove about 45 laps in AWSIM without stopping.',
            'With other cars it still rear-ends them, which is not safe, so I did not submit. I traced the cause to how opponents are placed in my simulator.',
          ],
        },
      ],
      links: [{ label: 'code is private' }],
    },
    {
      slug: 'kibo-rpc',
      title: 'Kibo Robot Programming Challenge',
      oneLine: '3rd in the Japan preliminary of the 6th edition; competing in the 7th',
      period: '2025 –',
      context: <>JAXA · {ext(url.kiboRpc, 'official page')}</>,
      tags: tags.kibo,
      thumb: { label: 'Kibo-RPC' },
      sections: [
        { heading: 'Overview', body: ['Teams program Astrobee, the free-flying robot inside the Japanese module “Kibo” on the ISS.'] },
        {
          heading: '6th edition (2025)',
          body: [
            <>
              Kobe University team “Hyperion”; I handled image recognition. 3rd in the Japan national preliminary (
              {ext(url.kibo6Prelim, 'JAXA report, Japanese')}).
            </>,
          ],
        },
        {
          heading: '7th edition (2026 –)',
          body: [
            'This time I handle attitude control. The sample code handled quaternions wrongly, so I fixed that first, set up an evaluation environment the whole team can use under the same conditions, and rewrote the trajectory tracking. On the hardest web-simulator setting the score went from 82.7 to an average of 205.9.',
            'We work in pairs so that anyone on the team can change the control code.',
          ],
        },
      ],
    },
    {
      slug: 'geniac',
      title: 'GENIAC-PRIZE 2026, Theme 2',
      oneLine: 'A team challenge: getting open models to write robot manipulation code',
      period: '2026.11 –',
      context: ext(url.geniac, 'NEDO'),
      tags: tags.geniac,
      thumb: { label: 'GENIAC' },
      sections: [
        {
          heading: 'Overview',
          body: [
            'Theme 2 is open foundation-model development for training physical-AI developers (students). Our team has open models write code that controls robots in Robosuite, LIBERO and BEHAVIOR.',
          ],
        },
        {
          heading: 'My part',
          body: [
            'I own BEHAVIOR (Isaac Sim): it is worth the most per task, but no one on the team could run it. I set it up on a GPU server, connected it to the team’s evaluation, fixed what was blocking it one by one, and it now runs in the team benchmark. My agent solves two of its tasks so far.',
          ],
        },
      ],
    },
    {
      slug: 'event-camera',
      title: 'An event camera as peripheral vision',
      oneLine: 'Choosing where to look, the way human central and peripheral vision split the work',
      period: '2026.10 –',
      context: 'Course project',
      tags: tags.fovea,
      thumb: { label: 'Event camera' },
      sections: [
        {
          heading: 'Overview',
          body: [
            'Human eyes see detail only at the centre and mostly motion around it. Following that, I am trying to choose where a high-resolution RGB camera looks from motion picked up by a wide-angle event camera. It is being tested in simulation and has no conclusive results yet.',
          ],
        },
      ],
    },
    {
      slug: 'ece276',
      title: 'UCSD ECE276A / B (self-study)',
      oneLine: 'Solved the state estimation, SLAM, planning and RL assignments on my own',
      period: '2024',
      context: 'UCSD open course material',
      tags: tags.ece,
      thumb: { label: 'ECE276' },
      sections: [],
      external: url.ece276a,
    },
  ],
  research: {
    title: 'Vision-Language Navigation Accounting for the Uncertainty of Object Recognition by Vision-Language Models',
    overview:
      'A robot told “go to the chair closest to the bed” has to find that object in a house it has never seen. Object recognition by vision-language models misses and confuses things, so I study how to take that uncertainty into account when deciding where to look next and when to commit to an answer.',
  },
  honors: [
    ['2025.07', <>3rd place, Japan national preliminary, 6th Kibo Robot Programming Challenge ({ext(url.kibo6Prelim, 'JAXA report, Japanese')})</>],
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
  footer: 'Graduating March 2028. Looking for internships and full-time positions in robot learning and autonomous driving.',
};

export const byLang = { ja, en };

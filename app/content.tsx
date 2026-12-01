import type { ReactNode } from 'react';
import { Clips, CompareTable, Flow, Timeline, type Stat } from './figures';

export type Lang = 'ja' | 'en';

export type Section = { heading: string; body: ReactNode[]; extra?: ReactNode };

export type Project = {
  slug: string;
  title: string;
  oneLine: string;
  period: string;
  context: ReactNode; // event / organisation, shown under the title
  tags: string[];
  thumb?: { video?: string; image?: string; label: string };
  stats?: Stat[];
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
      stats: [
        { value: '約45周', label: 'AWSIM上を1台で、止まらずに' },
        { value: '9.1 m/s', label: 'そのときの平均速度' },
        { value: '64×64', label: '方策が見るカメラ画像' },
        { value: '20並列', label: '1枚のGPUで同時に走らせるレース' },
      ],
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
          heading: '全体の流れ',
          body: [
            '手元ではAWSIMを実時間でしか動かせず、強化学習に必要な量の試行を回せませんでした。そこで学習用のシミュレータを自分で作り、学習した方策を公式のAWSIMで走らせて確かめています。',
          ],
          extra: (
            <Flow
              steps={[
                { title: 'AWSIMの配布データ', lines: ['コースの3Dモデル 約11.7万面', '背景の3D Gaussian Splatting 約145万点'] },
                { title: '独自シミュレータ', lines: ['GPUで一人称の画像を描き直す', '20レースを並列に走らせる'], accent: true },
                { title: 'QR-SACで学習', lines: ['方策は画像と車速・舵角だけを見る', '価値の推定にはコース形状と相手車も使う'] },
                { title: 'AWSIMで確認', lines: ['ROS 2上で方策を動かす', '走行距離と停止を記録する'], accent: true },
              ]}
              feedback="AWSIMで見つかった差をシミュレータへ戻す：カメラの画角、舵の遅れ、旋回の応答、壁の当たり判定、路面と壁の明るさ"
            />
          ),
        },
        {
          heading: '論文との対応',
          body: ['論文の設計はできるだけそのまま使い、AWSIMに合わせて変えたところと、自分で足したところを分けています。'],
          extra: (
            <CompareTable
              head={['項目', 'GT7の論文', 'このプロジェクト']}
              kinds={{ paper: '論文どおり', adapt: 'AWSIMに適応', own: '独自に追加', todo: '未実施' }}
              rows={[
                { item: 'ネットワーク', paper: 'CNN、GRU、2048×4層のMLP', mine: '同じ構成と大きさ', kind: 'paper' },
                { item: '学習則', paper: 'QR-SAC。価値の推定だけがコース形状と相手車を見る', mine: '同じ', kind: 'paper' },
                { item: '方策の入力', paper: '64×64の画像と車両の状態', mine: '画像は同じ。車両の状態は車輪速と舵角から作る', kind: 'adapt' },
                { item: '出力', paper: '10 Hzで舵の増減とアクセル・ブレーキ', mine: '同じ。AWSIMの20 Hzの指令へ補間する', kind: 'adapt' },
                { item: '学習環境', paper: 'GT7そのもの', mine: 'AWSIMの見た目を描き直す独自シミュレータ', kind: 'own' },
                { item: 'シミュレータ間の差', paper: '—', mine: '舵の偏りを加えた学習、画像の特徴抽出の合わせ込み', kind: 'own' },
                { item: '学習の規模', paper: '20並列×2万epoch×3 seed', mine: '論文の規模での学習はまだしていない', kind: 'todo' },
              ]}
            />
          ),
        },
        {
          heading: '試行の経緯',
          body: ['AWSIMで走らせるたびに止まった原因を探し、一つずつ直しました。主な節目です。'],
          extra: (
            <Timeline
              items={[
                {
                  stage: '単純な合成画像で学習',
                  result: '最長 87.6 m',
                  text: 'AWSIMで11回走らせて、1周もできませんでした。画角や明るさの差を一つずつ直しても届きませんでした。',
                },
                {
                  stage: 'AWSIMの見た目を描き直す',
                  result: '初めて1周',
                  text: 'コースの3Dモデルと背景を描き直し、壁の当たり判定をカートの外形に合わせました。ただ、1周できたのは8回中3回でした。',
                },
                {
                  stage: '入力の外れ値を除く',
                  result: '15周×2回',
                  text: 'AWSIMが報告する車の角速度に、1周に1回ほど ±1255 rad/s の外れ値が出て、方策が止まっていました。除いたあとは2回とも15周止まらずに走りました。',
                },
                {
                  stage: '舵にわざと偏りを加えて学習',
                  result: '計 約45周',
                  text: 'ずれた状態から立て直すことを覚えさせ、残ったシミュレータ間の差を吸収しました。3時点のcheckpointで、計約45周止まりませんでした。',
                },
                {
                  stage: '相手車と一緒に走る',
                  result: 'NO-GO',
                  text: 'AWSIMと独自シミュレータの画像78,210組で画像の特徴抽出を合わせ込むと、壁には当たらなくなりました。ただ、前の車に追突するため、提出は見送りました。',
                  ng: true,
                },
              ]}
            />
          ),
        },
        {
          heading: '独自シミュレータでの走行',
          body: [
            '学習に使っている独自シミュレータの中で、学習した方策を走らせた映像です。AWSIMの映像ではありません。左がカメラ画像、右上が方策に入る64×64の画像、右下が上から見た図です。',
          ],
          extra: (
            <Clips
              items={[
                {
                  src: '/img/awsim_sim_solo.mp4',
                  poster: '/img/awsim_sim_solo.jpg',
                  title: '単独走行。',
                  caption: 'AWSIMで止まらずに走ったのと同じ方策です。2周を約79秒で、壁に当たらずに走っています。',
                },
                {
                  src: '/img/awsim_sim_multi.mp4',
                  poster: '/img/awsim_sim_multi.jpg',
                  title: '相手3台との走行。',
                  caption:
                    '相手も同じ方策が運転しています。3番手から発進し、全員を抜いて1周しました。ただ、この条件で走らせた14回のうち完走は3回で、AWSIMでの複数台走行はまだ追突が残っています。',
                },
              ]}
            />
          ),
        },
        {
          heading: 'シミュレータについて',
          body: [
            'この学習用シミュレータは私が個人で作った独自のもので、自動運転AIチャレンジの公式シミュレータであるAWSIMとは別物です。大会運営が提供・サポートしているものではありません。見た目や車両の挙動にはAWSIMとの差が残っています。このページの周回数は、学習した方策を公式のAWSIM上で走らせて確かめたものです。',
            '配布されているデータをこのように使うことは運営が推奨しているものではないため、手元での学習・研究の範囲にとどめています。運営の方針に従い、シミュレータのコードと、データを読み込むためのスクリプトは公開していません。',
          ],
        },
        {
          heading: '結果と課題',
          body: [
            '1台で走らせると、AWSIM上で止まらずに約45周しました。周回数は走行距離から数えています。',
            '複数台では前の車に追突してしまい、安全と言える水準に届かなかったため、提出は見送りました。原因は、独自シミュレータでの相手車の置き方にあるところまで突き止めています。',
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
      stats: [
        { value: '~45 laps', label: 'alone in AWSIM, without stopping' },
        { value: '9.1 m/s', label: 'average speed over those laps' },
        { value: '64×64', label: 'camera image the policy sees' },
        { value: '20 races', label: 'run in parallel on one GPU' },
      ],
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
          heading: 'Pipeline',
          body: [
            'On my machine AWSIM only runs in real time, which is far too slow for the number of trials reinforcement learning needs. So I wrote my own training simulator, and check every trained policy by driving it in the official AWSIM.',
          ],
          extra: (
            <Flow
              steps={[
                { title: 'AWSIM assets', lines: ['track mesh, ~117k faces', '3D Gaussian Splatting backdrop, ~1.45M splats'] },
                { title: 'My simulator', lines: ['re-renders first-person images on the GPU', 'runs 20 races in parallel'], accent: true },
                { title: 'QR-SAC training', lines: ['policy sees image, speed and steering only', 'critic also sees track shape and opponents'] },
                { title: 'Check in AWSIM', lines: ['policy runs on ROS 2', 'distance and stops are logged'], accent: true },
              ]}
              feedback="Gaps found in AWSIM go back into the simulator: camera field of view, steering delay, turning response, wall collision shape, road and wall brightness."
            />
          ),
        },
        {
          heading: 'Paper vs. this project',
          body: ['I kept the paper’s design wherever I could, and separate what had to change for AWSIM from what I added myself.'],
          extra: (
            <CompareTable
              head={['Item', 'GT7 paper', 'This project']}
              kinds={{ paper: 'as in paper', adapt: 'adapted to AWSIM', own: 'my addition', todo: 'not yet' }}
              rows={[
                { item: 'Network', paper: 'CNN, GRU, 4×2048 MLP', mine: 'same layout and size', kind: 'paper' },
                { item: 'Algorithm', paper: 'QR-SAC; only the critic sees track shape and opponents', mine: 'same', kind: 'paper' },
                { item: 'Policy input', paper: '64×64 image and vehicle state', mine: 'same image; vehicle state built from wheel speed and steering', kind: 'adapt' },
                { item: 'Output', paper: 'steering change and throttle/brake at 10 Hz', mine: 'same, interpolated to AWSIM’s 20 Hz commands', kind: 'adapt' },
                { item: 'Training env.', paper: 'GT7 itself', mine: 'my simulator that re-renders AWSIM’s look', kind: 'own' },
                { item: 'Sim-to-sim gap', paper: '—', mine: 'steering-bias training, image encoder alignment', kind: 'own' },
                { item: 'Scale', paper: '20 workers × 20k epochs × 3 seeds', mine: 'not trained at paper scale yet', kind: 'todo' },
              ]}
            />
          ),
        },
        {
          heading: 'How it got there',
          body: ['After every AWSIM run I looked for why the kart stopped and fixed one cause at a time. The main steps:'],
          extra: (
            <Timeline
              items={[
                {
                  stage: 'Simple synthetic images',
                  result: 'best 87.6 m',
                  text: 'In 11 AWSIM runs it never finished a lap, even after fixing gaps in field of view and brightness one by one.',
                },
                {
                  stage: 'Re-render AWSIM’s look',
                  result: 'first full lap',
                  text: 'Re-rendered the track model and backdrop, and matched wall collisions to the kart’s outline. Still only 3 of 8 runs finished a lap.',
                },
                {
                  stage: 'Filter input outliers',
                  result: '15 laps × 2',
                  text: 'AWSIM’s reported yaw rate spiked to ±1255 rad/s about once a lap and stopped the policy. With the spikes filtered, both runs did 15 laps without stopping.',
                },
                {
                  stage: 'Train with steering bias',
                  result: '~45 laps total',
                  text: 'Adding a deliberate steering bias taught the policy to recover from drift and absorbed the remaining sim-to-sim gap. Three checkpoints drove about 45 laps in total without stopping.',
                },
                {
                  stage: 'Race with other cars',
                  result: 'NO-GO',
                  text: 'Aligning the image encoder on 78,210 AWSIM/re-render image pairs removed the wall contacts, but the kart still rear-ends the car ahead, so I did not submit.',
                  ng: true,
                },
              ]}
            />
          ),
        },
        {
          heading: 'Runs in my simulator',
          body: [
            'Trained policies driving inside my own training simulator. These are not AWSIM footage. Left: the camera image. Top right: the 64×64 image the policy sees. Bottom right: a top-down view.',
          ],
          extra: (
            <Clips
              items={[
                {
                  src: '/img/awsim_sim_solo.mp4',
                  poster: '/img/awsim_sim_solo.jpg',
                  title: 'Solo.',
                  caption: 'The same policy that ran in AWSIM without stopping. Two laps in about 79 s with no wall contact.',
                },
                {
                  src: '/img/awsim_sim_multi.mp4',
                  poster: '/img/awsim_sim_multi.jpg',
                  title: 'With three opponents.',
                  caption:
                    'The opponents are driven by the same policy. Starting third on the grid, it passes everyone and completes the lap. Only 3 of 14 runs in this setting finished, though, and in AWSIM it still rear-ends other cars.',
                },
              ]}
            />
          ),
        },
        {
          heading: 'About the simulator',
          body: [
            'The training simulator is my own independent work and is separate from AWSIM, the official simulator of the Automotive AI Challenge. It is not provided or supported by the organizers, and its rendering and vehicle behaviour still differ from AWSIM. The lap counts on this page were measured by running the trained policy in the official AWSIM.',
            'Using the distributed data this way is not something the organizers recommend, so I keep it to local learning and research. Following the organizers’ guidance, the simulator code and the scripts that load the data are not published.',
          ],
        },
        {
          heading: 'Results and open issues',
          body: [
            'Alone on track, it drove about 45 laps in AWSIM without stopping. Laps are counted from distance driven.',
            'With other cars it still rear-ends the car ahead, which is not safe, so I did not submit. I traced the cause to how opponents are placed in my simulator.',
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

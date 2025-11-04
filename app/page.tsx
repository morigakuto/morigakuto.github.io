import Image from 'next/image';

// 型定義
// type Experience = {
//   title: string;
//   company: string;
//   period: string;
//   description: {
//     subtitle: string;
//     details: string;
//   }[];
// };

type Education = {
  degree: string;
  school: string;
  department: string;
  period: string;
  status?: string;
};

// type Research = {
//   title: string;
//   description: string;
// };

// type Project = {
//   title: string;
//   period: string;
//   description: string;
//   tech?: string[];
//   link?: string;
// };

// type Skills = {
//   languages: string[];
//   frameworks: string[];
//   tools: string[];
//   databases: string[];
// };

// type Achievement = {
//   title: string;
//   organization: string;
//   period: string;
//   description: string;
//   link?: string;
// };

export default function Home() {
  // 時系列データ構造（新しいものが上に来るように）
  // const experiences: Experience[] = [
  //   {
  //     title: 'Software Engineering Intern',
  //     company: 'Baseconnect',
  //     period: '2023 - Present',
  //     description: [
  //       {
  //         subtitle: 'Data & Infrastructure',
  //         details: 'Built data pipelines using Embulk to BigQuery, created visualizations in Looker Studio, and deployed Docker containers to AWS using ECS and Terraform.'
  //       },
  //       {
  //         subtitle: 'Full-Stack Development',
  //         details: 'Developed web services with Ruby on Rails backend and TypeScript-based frontend using Next.js and Remix frameworks.'
  //       }
  //     ]
  //   }
  //   // ここに新しい経験を追加できる
  // ];

  const education: Education[] = [
    {
      degree: 'Master of Engineering',
      school: 'Kobe University',
      department: 'Graduate School of System Informatics',
      period: '2026.4 - 2028.3 (Expected)',
      status: 'Will continue research at CINAPS Lab'
    },
    {
      degree: 'Bachelor of Engineering',
      school: 'Kobe University',
      department: 'Faculty of Engineering, Department of Computer Science and Systems Engineering',
      period: '2021.4 - 2026.3 (Expected)',
      status: 'Senior (B4)'
    }
    // ここに新しい学歴を追加できる
  ];

  // const research: Research[] = [
  //   {
  //     title: 'CINAPS Lab Research',
  //     description: 'Joined CINAPS Lab in April 2024. Currently focusing on Vision-Language-Action (VLA) models and their applications in robotics, working on integrating advanced perception frameworks for practical robotic systems.'
  //   },
  //   {
  //     title: 'Probabilistic Robotics Study',
  //     description: 'Comprehensive study of probabilistic robotics fundamentals using "詳解 確率ロボティクス" (Probabilistic Robotics in Practice). Implementing core algorithms including localization, mapping, and SLAM in Python.'
  //   },
  //   {
  //     title: 'UCSD ECE276A/B - Sensing and Estimation in Robotics',
  //     description: 'Self-study of graduate-level robotics courses from UC San Diego (since June 2024). Completed assignments covering particle filters, visual-inertial SLAM, motion planning, and simultaneous localization and mapping. Implementation available on GitHub.'
  //   }
  //   // ここに新しい研究を追加できる
  // ];

  // const projects: Project[] = [
  //   {
  //     title: 'ECE276A - Sensing & Estimation in Robotics',
  //     period: '2024',
  //     description: 'Implementation of particle filters, visual-inertial odometry, and SLAM algorithms from UC San Diego graduate course.',
  //     tech: ['Python', 'NumPy', 'OpenCV', 'ROS'],
  //     link: 'https://github.com/morigakuto/ECE276A'
  //   },
  //   {
  //     title: 'ECE276B - Planning & Learning in Robotics',
  //     period: '2024',
  //     description: 'Advanced robotics algorithms including motion planning, reinforcement learning, and model predictive control.',
  //     tech: ['Python', 'PyTorch', 'Gymnasium', 'MuJoCo'],
  //     link: 'https://github.com/morigakuto/ECE276B'
  //   }
  //   // ここに個人プロジェクトを追加できる
  // ];

  // const achievements: Achievement[] = [
  //   {
  //     title: '3rd Place - Japan Preliminary Round',
  //     organization: 'JAXA Kibo Robot Programming Challenge (Kibo-RPC)',
  //     period: '2024',
  //     description: 'Team member of "Hyperion". Developed autonomous navigation and control algorithms for the Astrobee robot on the International Space Station.',
  //     link: 'https://humans-in-space.jaxa.jp/biz-lab/news/detail/004818.html'
  //   }
  //   // ここに新しい成果を追加できる
  // ];

  // const skills: Skills = {
  //   languages: ['Python', 'TypeScript', 'Ruby', 'Java', 'C++'],
  //   frameworks: ['React', 'Next.js', 'Remix', 'Ruby on Rails', 'ROS'],
  //   tools: ['Docker', 'AWS', 'Terraform', 'Git', 'BigQuery'],
  //   databases: ['PostgreSQL', 'MySQL', 'Redis']
  // };

  return (
    <div className="min-h-screen bg-[#063559] text-[#63ff88] font-sans">
      {/* ヒーローヘッダー */}
      <header className="border-b border-[#63ff88]/10">
        <div className="max-w-6xl mx-auto px-6 py-16 sm:px-8 lg:py-20">
          <div className="flex flex-col items-center text-center space-y-6">
            {/* プロフィール画像 */}
            <div className="relative">
              <Image
                src="/profile.png"
                alt="Gakuto Mori"
                width={1506}
                height={1484}
                priority
                className="h-24 w-24 rounded-full object-cover ring-1 ring-[#63ff88]/20"
              />
            </div>

            {/* 名前とタイトル */}
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl text-[#63ff88]">
                Gakuto Mori
              </h1>
              <div className="space-y-1">
                <p className="text-lg sm:text-xl text-[#63ff88]/80">
                  Kobe University
                </p>
                <p className="text-base text-[#63ff88]/70">
                  Faculty of Engineering • Computer Science and Systems Engineering
                </p>
                <p className="text-base text-[#63ff88]/70">
                  Senior (B4) CINAPS Lab
                </p>
              </div>
            </div>

            {/* ナビゲーションリンク */}
            <nav className="flex flex-wrap justify-center gap-3 sm:gap-4 text-sm">
              <a
                href="mailto:gakuto0177@gmail.com"
                className="px-4 py-2 rounded-md text-[#63ff88]/80 hover:text-[#63ff88] hover:bg-[#63ff88]/5 transition-colors duration-200"
              >
                Email
              </a>
              <a
                href="https://github.com/morigakuto"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-md text-[#63ff88]/80 hover:text-[#63ff88] hover:bg-[#63ff88]/5 transition-colors duration-200"
              >
                GitHub
              </a>
              <a
                href="https://cinapslab.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-md text-[#63ff88]/80 hover:text-[#63ff88] hover:bg-[#63ff88]/5 transition-colors duration-200"
              >
                CINAPS Lab
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="relative">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-16 lg:py-20">
          <div className="space-y-20">

            {/* About Section */}
            <section id="about" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-6 text-[#63ff88]">About</h2>
              <p className="leading-relaxed text-lg text-[#63ff88]/70 max-w-4xl">
                I am a senior at Kobe University and a researcher in the CINAPS Lab. My academic and
                research interests lie at the intersection of <span className="font-medium text-[#63ff88]">autonomous driving</span> and{' '}
                <span className="font-medium text-[#63ff88]">Vision-Language-Action (VLA) models</span>. I am passionate about building intelligent
                systems that can perceive, understand, and act in complex, real-world environments.
              </p>
            </section>

            {/* Education Section */}
            <section id="education" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-8 text-[#63ff88]">Education</h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <article key={index} className="border-l-2 border-[#63ff88]/20 pl-6 hover:border-[#63ff88]/40 transition-colors duration-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-medium text-[#63ff88]">{edu.degree}</h3>
                        <p className="text-lg text-[#63ff88]/70 mt-1">{edu.school}</p>
                        <a
                          href="https://www.csi.kobe-u.ac.jp/english/index.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base text-[#63ff88]/70 mt-2 hover:text-[#63ff88] transition-colors inline-block underline-offset-2 hover:underline"
                        >
                          {edu.department}
                        </a>
                        {edu.status && <p className="text-sm text-[#63ff88]/70 mt-1 italic">{edu.status}</p>}
                      </div>
                      <span className="text-sm text-[#63ff88]/70 font-mono">{edu.period}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Experience Section */}
            {/* <section id="experience" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-8 text-[#63ff88]">Experience</h2>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <article key={index} className="relative">
                    <div className="absolute left-0 w-3 h-3 bg-[#63ff88]/30 rounded-full -translate-x-[5px] mt-2"></div>
                    <div className="pl-8">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-medium text-[#63ff88]">{exp.title}</h3>
                          <p className="text-base text-[#63ff88]/70 mt-1">{exp.company}</p>
                        </div>
                        <span className="text-sm text-[#63ff88]/70 font-mono">{exp.period}</span>
                      </div>
                      <div className="space-y-4 mt-4">
                        {exp.description.map((desc, descIndex) => (
                          <div key={descIndex} className="pl-4 border-l border-[#63ff88]/10">
                            <h4 className="text-base font-medium text-[#63ff88]/90 mb-2">{desc.subtitle}</h4>
                            <p className="text-base leading-relaxed text-[#63ff88]/70">{desc.details}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section> */}

            {/* Research Section */}
            {/* <section id="research" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-8 text-[#63ff88]">Research</h2>
              <div className="space-y-6">
                {research.map((item, index) => (
                  <div key={index} className="group">
                    <h3 className="text-xl font-medium text-[#63ff88] group-hover:text-[#63ff88]/90 transition-colors mb-3">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#63ff88]/70 pl-4">{item.description}</p>
                  </div>
                ))}
              </div>
            </section> */}

            {/* Achievements Section */}
            {/* <section id="achievements" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-8 text-[#63ff88]">Achievements</h2>
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <article key={index} className="relative">
                    <div className="absolute left-0 w-3 h-3 bg-[#63ff88]/40 rounded-full -translate-x-[5px] mt-2"></div>
                    <div className="pl-8">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-medium text-[#63ff88]">{achievement.title}</h3>
                          <p className="text-base text-[#63ff88]/70 mt-1">{achievement.organization}</p>
                        </div>
                        <span className="text-sm text-[#63ff88]/70 font-mono">{achievement.period}</span>
                      </div>
                      <p className="text-base leading-relaxed text-[#63ff88]/70 mb-2">{achievement.description}</p>
                      {achievement.link && (
                        <a
                          href={achievement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[#63ff88]/70 hover:text-[#63ff88] transition-colors underline-offset-2 hover:underline"
                        >
                          View Details →
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section> */}

            {/* Projects Section (個人プロジェクト用) */}
            {/* {projects.length > 0 && (
              <section id="projects" className="scroll-mt-20">
                <h2 className="text-2xl font-semibold mb-6 text-[#63ff88]">Projects</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {projects.map((project, index) => (
                    <div key={index} className="rounded-lg bg-[#063559]/30 border border-[#63ff88]/10 p-5 transition-colors duration-200 hover:bg-[#063559]/40">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-medium text-[#63ff88]">{project.title}</h3>
                        <span className="text-sm text-[#63ff88]/60">{project.period}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#63ff88]/70 mb-3">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {project.tech?.map((tech, techIndex) => (
                            <span key={techIndex} className="text-xs px-2 py-1 rounded bg-[#63ff88]/10 text-[#63ff88]/80">
                              {tech}
                            </span>
                          ))}
                        </div>
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-sm text-[#63ff88]/70 hover:text-[#63ff88]">
                            View →
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )} */}

            {/* Skills Section */}
            {/* <section id="skills" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-8 text-[#63ff88]">Skills</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-[#63ff88] mb-3">Languages</h3>
                  <div className="flex flex-wrap gap-3">
                    {skills.languages.map((skill, index) => (
                      <span key={index} className="text-base text-[#63ff88]/70 hover:text-[#63ff88] transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#63ff88] mb-3">Frameworks & Libraries</h3>
                  <div className="flex flex-wrap gap-3">
                    {skills.frameworks.map((skill, index) => (
                      <span key={index} className="text-base text-[#63ff88]/70 hover:text-[#63ff88] transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#63ff88] mb-3">Tools & Platforms</h3>
                  <div className="flex flex-wrap gap-3">
                    {skills.tools.map((skill, index) => (
                      <span key={index} className="text-base text-[#63ff88]/70 hover:text-[#63ff88] transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#63ff88] mb-3">Databases</h3>
                  <div className="flex flex-wrap gap-3">
                    {skills.databases.map((skill, index) => (
                      <span key={index} className="text-base text-[#63ff88]/70 hover:text-[#63ff88] transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section> */}

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-6 text-[#63ff88]">Contact</h2>
              <p className="text-lg leading-relaxed text-[#63ff88]/70 mb-8 max-w-3xl">
                I am actively seeking internship and full-time opportunities in software engineering and research.
                Feel free to reach out if you&apos;re interested in my work or have opportunities that align with my interests.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 text-lg">
                <a
                  href="mailto:gakuto0177@gmail.com"
                  className="text-[#63ff88]/70 hover:text-[#63ff88] transition-colors duration-200 underline-offset-4 hover:underline"
                >
                  gakuto0177@gmail.com
                </a>
                <span className="text-[#63ff88]/30 hidden sm:inline">•</span>
                <a
                  href="https://github.com/morigakuto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#63ff88]/70 hover:text-[#63ff88] transition-colors duration-200 underline-offset-4 hover:underline"
                >
                  GitHub
                </a>
                <span className="text-[#63ff88]/30 hidden sm:inline">•</span>
                <a
                  href="https://cinapslab.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#63ff88]/70 hover:text-[#63ff88] transition-colors duration-200 underline-offset-4 hover:underline"
                >
                  CINAPS Lab
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
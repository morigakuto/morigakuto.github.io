import Image from 'next/image';

export default function Home() {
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
              <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed text-[#63ff88]/70">
                Senior (B4), Department of Computer Science and Systems Engineering
                <span className="block mt-1">Kobe University • CINAPS Lab</span>
              </p>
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
            {/* Profile Section */}
            <section id="profile" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-4 text-[#63ff88]">Profile</h2>
              <div className="bg-[#063559]/30 rounded-lg p-6 border border-[#63ff88]/10">
                <p className="leading-relaxed text-base text-[#63ff88]/80">
                  I am a senior at Kobe University and a researcher in the CINAPS Lab. My academic and
                  research interests lie at the intersection of <span className="font-medium text-[#63ff88]">autonomous driving</span> and{' '}
                  <span className="font-medium text-[#63ff88]">Vision-Language-Action (VLA) models</span>. I am passionate about building intelligent
                  systems that can perceive, understand, and act in complex, real-world environments.
                </p>
              </div>
            </section>

            {/* Research Focus Section */}
            <section id="research" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-6 text-[#63ff88]">Research Focus</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {/* Research Card 1 */}
                <div className="rounded-lg bg-[#063559]/30 border border-[#63ff88]/10 p-5 transition-colors duration-200 hover:bg-[#063559]/40">
                  <h3 className="text-lg font-medium mb-2 text-[#63ff88]">
                    VLA Model Implementation for Robotics
                  </h3>
                  <p className="text-sm leading-relaxed text-[#63ff88]/70">
                    Adapting advanced perception models for practical robotics. Working on integrating the
                    Uncertainty-Informed Active Perception (uiap-ogn) framework into ROS environment
                    for the CMU Vision-Language-Action Challenge.
                  </p>
                </div>

                {/* Research Card 2 */}
                <div className="rounded-lg bg-[#063559]/30 border border-[#63ff88]/10 p-5 transition-colors duration-200 hover:bg-[#063559]/40">
                  <h3 className="text-lg font-medium mb-2 text-[#63ff88]">
                    Foundations in Autonomous Systems
                  </h3>
                  <p className="text-sm leading-relaxed text-[#63ff88]/70">
                    In-depth study of Probabilistic Robotics and completing UCSD ECE course series
                    (ECE276A/B), covering topics in SLAM, motion planning, and state estimation.
                  </p>
                </div>
              </div>
            </section>

            {/* Projects & Experience Section */}
            <section id="projects" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-6 text-[#63ff88]">Projects & Experience</h2>
              <div className="space-y-4">
                {/* Baseconnect Intern Experience */}
                <article className="rounded-lg bg-[#063559]/30 border border-[#63ff88]/10 p-6 transition-colors duration-200 hover:bg-[#063559]/40">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-medium text-[#63ff88]">
                      Software Engineering Intern
                    </h3>
                    <span className="text-sm text-[#63ff88]/60">Baseconnect</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-base font-medium text-[#63ff88]/90 mb-1">Full-Stack Development</h4>
                      <p className="text-sm leading-relaxed text-[#63ff88]/70">
                        Developed web services with{' '}
                        <span className="font-medium">Ruby on Rails</span> backend and{' '}
                        <span className="font-medium">TypeScript</span>-based frontend using{' '}
                        <span className="font-medium">Next.js</span> and{' '}
                        <span className="font-medium">Remix</span> frameworks.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-base font-medium text-[#63ff88]/90 mb-1">Data & Infrastructure</h4>
                      <p className="text-sm leading-relaxed text-[#63ff88]/70">
                        Built data pipelines using <span className="font-medium">Embulk</span> to{' '}
                        <span className="font-medium">BigQuery</span>, created visualizations in{' '}
                        <span className="font-medium">Looker Studio</span>, and deployed{' '}
                        <span className="font-medium">Docker</span> containers to{' '}
                        <span className="font-medium">AWS</span> using{' '}
                        <span className="font-medium">ECS</span> and{' '}
                        <span className="font-medium">Terraform</span>.
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-20">
              <h2 className="text-2xl font-semibold mb-4 text-[#63ff88]">Get in Touch</h2>
              <div className="rounded-lg bg-[#063559]/30 p-6 border border-[#63ff88]/10">
                <p className="text-base leading-relaxed text-[#63ff88]/80 mb-6">
                  I actively share my projects on GitHub and research updates via the CINAPS Lab. If you
                  are interested in autonomous driving, VLA models, or potential collaborations, please
                  feel free to reach out.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="mailto:gakuto0177@gmail.com"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-md text-[#63ff88]/80 hover:text-[#63ff88] hover:bg-[#63ff88]/5 transition-colors duration-200"
                  >
                    gakuto0177@gmail.com
                  </a>
                  <a
                    href="https://github.com/morigakuto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-md text-[#63ff88]/80 hover:text-[#63ff88] hover:bg-[#63ff88]/5 transition-colors duration-200"
                  >
                    GitHub: morigakuto
                  </a>
                  <a
                    href="https://cinapslab.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-md text-[#63ff88]/80 hover:text-[#63ff88] hover:bg-[#63ff88]/5 transition-colors duration-200"
                  >
                    CINAPS Lab
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
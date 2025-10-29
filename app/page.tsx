export default function Home() {
  return (
    <div className="min-h-screen bg-[#063559] text-[#63ff88] font-sans">
      {/* Header */}
      <header className="border-b border-[#63ff88] border-opacity-30 py-8">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            森 楽人 / Gakuto Mori
          </h1>
          <p className="mb-4">
            神戸大学 工学部 情報知能工学科 4年 /{' '}
            <a
              href="https://cinapslab.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              CINAPS研究室
            </a>
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:gakuto0177@gmail.com"
              className="hover:text-white transition-colors"
            >
              Email: gakuto0177@gmail.com
            </a>
            <a
              href="https://github.com/gakuto06250177"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub: gakuto06250177
            </a>
          </div>
        </div>
      </header>

      {/* Summary */}
     
    </div>
  );
}

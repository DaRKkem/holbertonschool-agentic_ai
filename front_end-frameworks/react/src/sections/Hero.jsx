/* Hero.jsx Component */

function Hero() {
  return (
    <>
      <section className="relative pt-36 pb-24 flex flex-col justify-center items-center border-b border-surface bg-bg overflow-hidden" id="hero-section">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-size-[72px_72px] opacity-30"></div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>
        <div className="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
          <p className="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-accent-soft rounded-full border border-accent/20 bg-accent/10">
            <span className="block text-[8px]">✦</span>
              The future of coding
            <span className="block text-[8px]">✦</span>
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
            Build smarter workflows
            <span className="block text-accent-soft">with Agentic AI</span>
          </h1>

          <p className="max-w-2xl text-sm md:text-base text-text-soft">
            Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
          </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a className="px-4 py-2 font-semibold text-violet-50 rounded-md transition bg-accent hover:bg-accent-dark shadow-lg shadow-accent/30" href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer">
            Start learning with Holberton School →
          </a>
          <a className="px-4 py-2 font-semibold text-violet-50 rounded-md transition border border-line bg-bg hover:bg-surface shadow-lg shadow-bg/40" href="https://www.holbertonschool.fr/methodologie" target="_blank" rel="noopener noreferrer">
            Methodology
          </a>
        </div>

        <div className="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
            <strong className="block text-4xl font-black text-accent-soft">10K+</strong>
            <span className="block mt-1 text-xs text-text-dim">Active agents</span>
          </div>
          <div className="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
            <strong className="block text-4xl font-black text-accent-soft">99.9%</strong>
            <span className="block mt-1 text-xs text-text-dim">Uptime</span>
          </div>
          <div className="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
            <strong className="block text-4xl font-black text-accent-soft">50M+</strong>
            <span className="block mt-1 text-xs text-text-dim">Tasks automated</span>
          </div>
          <div className="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
              <strong className="block text-4xl font-black text-accent-soft">24/7</strong>
              <span className="block mt-1 text-xs text-text-dim">Support</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero

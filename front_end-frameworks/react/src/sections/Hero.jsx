import {} from 'lucide-react'

function Hero() {
  return (
    <>
      <section className="relative pt-36 pb-24 flex flex-col justify-center items-center border-b border-darken bg-darkest overflow-hidden" id="hero-section">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-size-[72px_72px] opacity-30"></div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>
        <div className="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
          <p className="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-highlight rounded-full border border-btn/20 bg-btn/10">
            <span className="block text-[8px]">✦</span>
              The future of coding
            <span className="block text-[8px]">✦</span>
          </p>
          <h1 class="text-5xl md:text-7xl font-black tracking-tight leading-none">
            Build smarter workflows
            <span class="block text-highlight">with Agentic AI</span>
          </h1>

          <p class="max-w-2xl text-sm md:text-base text-muted">
            Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
          </p>

        <div class="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a class="px-4 py-2 font-semibold text-violet-50 rounded-md transition bg-btn hover:bg-btn2 shadow-lg shadow-btn/30" href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer">
            Start learning with Holberton School →
          </a>
          <a class="px-4 py-2 font-semibold text-violet-50 rounded-md transition border border-darker bg-darkest hover:bg-darken shadow-lg shadow-darkest/40" href="https://www.holbertonschool.fr/methodologie" target="_blank" rel="noopener noreferrer">
            Methodology
          </a>
        </div>

        <div class="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="p-6 rounded-xl border border-darker bg-darkest shadow-xl shadow-darkest/40">
            <strong class="block text-4xl font-black text-highlight">10K+</strong>
            <span class="block mt-1 text-xs text-dark">Active agents</span>
          </div>
          <div class="p-6 rounded-xl border border-darker bg-darkest shadow-xl shadow-darkest/40">
            <strong class="block text-4xl font-black text-highlight">99.9%</strong>
            <span class="block mt-1 text-xs text-dark">Uptime</span>
          </div>
          <div class="p-6 rounded-xl border border-darker bg-darkest shadow-xl shadow-darkest/40">
            <strong class="block text-4xl font-black text-highlight">50M+</strong>
            <span class="block mt-1 text-xs text-dark">Tasks automated</span>
          </div>
          <div class="p-6 rounded-xl border border-darker bg-darkest shadow-xl shadow-darkest/40">
              <strong class="block text-4xl font-black text-highlight">24/7</strong>
              <span class="block mt-1 text-xs text-dark">Support</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero

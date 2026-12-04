/* Hero.jsx Component */

import GradientBackground from "./GradientBackground.jsx";

function Hero() {
  return (
    <section
      id="hero-section"
      className="relative pt-36 pb-24 flex flex-col justify-center items-center border-b border-surface bg-bg overflow-hidden"
    >
      {/* Gradient Background */}
      <GradientBackground />

      <div className="container-page">
        {/* Eyebrow */}
        <p className="badge">
          <span className="block text-[8px]">✦</span>
          The future of coding
          <span className="block text-[8px]">✦</span>
        </p>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
          Build smarter workflows
          <span className="block text-accent-soft">with Agentic AI</span>
        </h1>

        {/* Intro */}
        <p className="section-intro">
          Create autonomous AI agents that think, plan, and execute complex tasks. Transform your
          business with intelligent automation.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="https://www.holbertonschool.fr/"
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start learning with Holberton School →
          </a>
          <a
            href="https://www.holbertonschool.fr/methodologie"
            className="btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Methodology
          </a>
        </div>

        {/* Stats */}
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
  );
}

export default Hero;

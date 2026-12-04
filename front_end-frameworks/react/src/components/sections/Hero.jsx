/* Hero.jsx Component */

import GradientBackground from "../ui/GradientBackground.jsx";
import SectionBadge from "../ui/SectionBadge.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import Button from "../ui/Button.jsx";
import StatCard from "../cards/StatCard.jsx";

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
        <SectionBadge>The future of coding</SectionBadge>

        {/* Title */}
        <SectionTitle as="h1" className="text-5xl md:text-7xl">
          Build smarter workflows
          <span className="block text-accent-soft">with Agentic AI</span>
        </SectionTitle>

        {/* Intro */}
        <p className="section-intro">
          Create autonomous AI agents that think, plan, and execute complex tasks. Transform your
          business with intelligent automation.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button href="https://www.holbertonschool.fr/">
            Start learning with Holberton School →
          </Button>
          <Button href="https://www.holbertonschool.fr/methodologie" variant="ghost">
            Methodology
          </Button>
        </div>

        {/* Stats */}
        <div className="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCard value="10K+" label="Active agents" />
          <StatCard value="99.9%" label="Uptime" />
          <StatCard value="50M+" label="Tasks automated" />
          <StatCard value="24/7" label="Support" />
        </div>
      </div>
    </section>
  );
}

export default Hero;

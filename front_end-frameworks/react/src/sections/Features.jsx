/* Features.jsx Component */

import { features } from "../data/features.js";
import FeatureCard from "../components/FeatureCard.jsx"

function Features() {
  return (
    <section id="features-section"
      className="section-dark"
    >
      <div className="container-page">
        {/* Eyebrow */}
        <p className="badge">
          <span className="block text-[8px]">✦</span>
          Features
          <span className="block text-[8px]">✦</span>
        </p>

        {/* Title */}
        <h2 className="section-title">
          Everything you need to build
          <span className="block text-accent-soft">With powerful AI agents</span>
        </h2>

        {/* FeatureCards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;

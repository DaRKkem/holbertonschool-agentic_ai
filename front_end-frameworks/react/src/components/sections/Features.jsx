/* Features.jsx Component */

import features from "../../data/features";
import FeatureCard from "../cards/FeatureCard.jsx"
import SectionBadge from "../ui/SectionBadge.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";

function Features() {
  return (
    <section id="features-section"
      className="section-dark"
    >
      <div className="container-page w-full">
        {/* Eyebrow */}
        <SectionBadge>Features</SectionBadge>

        {/* Title */}
        <SectionTitle>
          Everything you need to build
          <span className="block text-accent-soft">With powerful AI agents</span>
        </SectionTitle>

        {/* FeatureCards */}
        <div className="w-full mx-auto mt-12 grid md:grid-cols-3 gap-8">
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

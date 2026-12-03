/* Features.jsx Component */

import steps from "../data/steps";
import features from "../data/features.js";

function Features() {
  return (
    <section id="about-section"
      className="relative section-dark"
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


      </div>
    </section>
  );
}

export default Features;

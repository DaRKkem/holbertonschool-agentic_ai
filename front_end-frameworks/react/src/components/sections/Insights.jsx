/* Insights.jsx Component */

import { useState, useEffect } from "react";
import getInsights from "../../services/insightsService.js";
import InsightCard from "../cards/InsightCard.jsx";
import SectionBadge from "../ui/SectionBadge.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";

function Insights() {
  const [insights, setInsights] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadInsights() {
      try {
        const data = await getInsights();
        setInsights(data);
      } catch (err) {
        setError("Unable to load insights.");
      }
    }
    loadInsights();
  }, []);

  return (
    <section id="insights-section" className="section-dark pb-24 border-b border-surface">
      <div className="container-page">
        {/* Eyebrow */}
        <SectionBadge>Insights</SectionBadge>

        {/* Title */}
        <SectionTitle>
          Explore Agentic AI
          <span className="block text-accent-soft">Through real-world scenes</span>
        </SectionTitle>

        {/* Error */}
        {error && <p className="text-red-400">{error}</p>}

        {/* Grid */}
        <div className="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <InsightCard key={insight.title} {...insight} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Insights;

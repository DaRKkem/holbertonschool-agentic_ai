<!-- Insights.vue Component -->

<script setup>
import { ref, onMounted } from "vue";
import getInsights from "../../services/insightsService.js";
import InsightCard from "../cards/InsightCard.vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";

const insights = ref([]);
const error = ref("");

// Same role as useEffect(() => {...}, []) in React: runs once after the first render
onMounted(async () => {
  try {
    insights.value = await getInsights();
  } catch {
    error.value = "Unable to load insights.";
  }
});
</script>

<template>
  <section id="insights-section" class="section-dark pb-24 border-b border-surface">
    <div class="container-page">
      <!-- Eyebrow -->
      <SectionBadge>Insights</SectionBadge>

      <!-- Title -->
      <SectionTitle>
        Explore Agentic AI
        <span class="block text-accent-soft">Through real-world scenes</span>
      </SectionTitle>

      <!-- Error -->
      <p v-if="error" class="text-red-400">{{ error }}</p>

      <!-- Grid -->
      <div class="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <InsightCard
          v-for="(insight, index) in insights"
          :key="insight.title"
          v-bind="insight"
          :index="index"
        />
      </div>
    </div>
  </section>
</template>

<!-- Insights.svelte Component -->

<script>
  import { onMount } from "svelte";
  import getInsights from "../../services/insightsService.js";
  import InsightCard from "../cards/InsightCard.svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";

  let insights = $state([]);
  let error = $state("");

  // Same role as useEffect(() => {...}, []) in React: runs once after the first render
  onMount(async () => {
    try {
      insights = await getInsights();
    } catch {
      error = "Unable to load insights.";
    }
  });
</script>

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
    {#if error}
      <p class="text-red-400">{error}</p>
    {/if}

    <!-- Grid -->
    <div class="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each insights as insight, index (insight.title)}
        <InsightCard {...insight} {index} />
      {/each}
    </div>
  </div>
</section>

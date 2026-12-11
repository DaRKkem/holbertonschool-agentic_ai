<!-- Features.svelte Component -->

<script>
  import features from "../../data/features.js";
  import FeatureCard from "../cards/FeatureCard.svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";
</script>

<section id="features-section" class="section-dark">
  <div class="container-page w-full">
    <!-- Eyebrow -->
    <SectionBadge>Features</SectionBadge>

    <!-- Title -->
    <SectionTitle>
      Everything you need to build
      <span class="block text-accent-soft">With powerful AI agents</span>
    </SectionTitle>

    <!-- FeatureCards -->
    <div class="w-full mx-auto mt-12 grid md:grid-cols-3 gap-8">
      {#each features as feature (feature.title)}
        <FeatureCard icon={feature.icon} title={feature.title} description={feature.description} />
      {/each}
    </div>
  </div>
</section>

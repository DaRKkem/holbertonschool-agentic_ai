<!-- Features.vue Component -->

<script setup>
import features from "../../data/features.js";
import FeatureCard from "../cards/FeatureCard.vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";
</script>

<template>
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
        <FeatureCard
          v-for="feature in features"
          :key="feature.title"
          :icon="feature.icon"
          :title="feature.title"
          :description="feature.description"
        />
      </div>
    </div>
  </section>
</template>

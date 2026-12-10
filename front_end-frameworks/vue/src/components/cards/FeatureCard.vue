<!-- FeatureCard.vue Component -->

<script setup>
defineProps({
  icon: { type: [Object, Function], required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
});
</script>

<template>
  <article class="card p-8 flex flex-col justify-start items-start gap-4 text-start">
    <!-- Icon -->
    <div class="icon-box w-8 h-8">
      <component :is="icon" class="w-5 h-5" />
    </div>

    <!-- Content -->
    <h3 class="text-sm font-bold">{{ title }}</h3>
    <p class="-mt-3 text-sm text-text-dim">{{ description }}</p>
  </article>
</template>

<!-- InsightCard.vue Component -->

<script setup>
import { computed } from "vue";

const props = defineProps({
  category: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  index: { type: Number, required: true },
});

const isFirst = computed(() => props.index === 0);
</script>

<template>
  <article :class="['card group relative min-h-80 overflow-hidden', { 'sm:col-span-2': isFirst }]">
    <img
      :src="image"
      :alt="title"
      class="absolute inset-0 w-full h-full object-cover opacity-50 transition duration-500 group-hover:scale-110 group-hover:opacity-75"
    />

    <!-- Gradient overlay -->
    <div class="absolute inset-0 bg-linear-to-t from-black via-black/70 to-transparent"></div>

    <!-- Content -->
    <div class="relative z-10 min-h-80 p-6 flex flex-col justify-end items-start text-start">
      <span class="badge">{{ category }}</span>
      <h3 class="mt-2 text-2xl font-bold">{{ title }}</h3>
      <p class="max-w-sm mt-1 text-sm text-text-dim">{{ description }}</p>
    </div>
  </article>
</template>

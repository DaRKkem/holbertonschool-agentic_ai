<!-- SectionTitle.vue Component -->

<script setup>
defineProps({
  as: { type: String, default: "h2" },
});
</script>

<template>
  <!-- <component :is> renders the tag given in "as" (h1, h2...) -->
  <component :is="as" class="section-title">
    <slot />
  </component>
</template>

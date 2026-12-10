<!-- Button.vue Component -->

<script setup>
defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" },
});
</script>

<template>
  <!-- The "class" given by the parent is merged automatically (fallthrough attribute) -->
  <a
    :href="href"
    :class="`btn-${variant}`"
    target="_blank"
    rel="noopener noreferrer"
  >
    <slot />
  </a>
</template>

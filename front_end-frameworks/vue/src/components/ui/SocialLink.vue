<!-- SocialLink.vue Component -->

<script setup>
defineProps({
  href: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: String, required: true },
});
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="label"
    class="w-8 h-8 flex-center rounded-md border border-line bg-bg hover:bg-accent transition"
  >
    <i :class="['bi', icon]"></i>
  </a>
</template>

<!-- Header.vue Component -->

<script setup>
import Brand from "../ui/Brand.vue";
import Button from "../ui/Button.vue";

const links = [
  { href: "#about-section", label: "About" },
  { href: "#features-section", label: "Features" },
  { href: "#insights-section", label: "Insights" },
  { href: "#contact-section", label: "Contact" },
];
</script>

<template>
  <header class="fixed top-0 right-0 left-0 w-full z-50 text-text border-b border-surface bg-bg/80 backdrop-blur">
    <div class="max-w-6xl mx-auto h-14 px-6 flex justify-between items-center">
      <!-- Logo -->
      <Brand />

      <!-- Navigation -->
      <nav class="flex-center gap-8 text-xs text-text-dim">
        <ul class="hidden md:flex-center gap-8">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" class="hover:text-text">{{ link.label }}</a>
          </li>
        </ul>

        <!-- CTA -->
        <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp" class="text-text">Enroll now</Button>
      </nav>
    </div>
  </header>
</template>

<!-- Footer.vue Component -->

<script setup>
import Brand from "../ui/Brand.vue";
import SocialLink from "../ui/SocialLink.vue";

const year = new Date().getFullYear();

const socials = [
  { href: "https://www.instagram.com/holbertonfrance/", label: "Instagram", icon: "bi-instagram" },
  { href: "https://www.tiktok.com/@holbertonfrance", label: "TikTok", icon: "bi-tiktok" },
  { href: "https://x.com/HolbertonFRA", label: "X", icon: "bi-twitter-x" },
  { href: "https://www.youtube.com/@HolbertonFrance", label: "YouTube", icon: "bi-youtube" },
];

const navigation = [
  { href: "#hero-section", label: "Hero section" },
  { href: "#about-section", label: "About" },
  { href: "#features-section", label: "Features" },
  { href: "#insights-section", label: "Insights" },
  { href: "#contact-section", label: "Contact" },
];

const school = [
  { href: "https://www.holbertonschool.fr/", label: "About" },
  { href: "https://www.holbertonschool.fr/methodologie", label: "Methodology" },
  { href: "https://www.holbertonschool.fr/a-propos", label: "Story" },
  { href: "https://www.holbertonschool.fr/agenda", label: "Agenda" },
];

const curriculum = [
  { href: "https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering", label: "Bachelor" },
  { href: "https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme", label: "Program" },
];
</script>

<template>
  <footer class="bg-black px-6">
    <div class="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
      <div class="md:col-span-2 flex flex-col items-start gap-4">
        <!-- Logo/Description/SocialNetworks -->
        <Brand />

        <p class="text-xs text-text-dim">Explore the future of development with Agentic AI.</p>
        <div class="flex items-center gap-2">
          <SocialLink
            v-for="social in socials"
            :key="social.label"
            :href="social.href"
            :label="social.label"
            :icon="social.icon"
          />
        </div>
      </div>

      <!-- Navigation -->
      <div>
        <h3 class="mb-4 text-sm font-bold">Navigation</h3>
        <ul class="text-xs text-text-dim flex flex-col justify-start items-start gap-2">
          <li v-for="link in navigation" :key="link.href">
            <a :href="link.href" class="hover:text-text">{{ link.label }}</a>
          </li>
        </ul>
      </div>

      <!-- Holberton School -->
      <div>
        <h3 class="mb-4 text-sm font-bold">Holberton School</h3>
        <ul class="text-xs text-text-dim flex flex-col justify-start items-start gap-2">
          <li v-for="link in school" :key="link.href">
            <a :href="link.href" class="hover:text-text" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
          </li>
        </ul>
      </div>

      <!-- Curriculum -->
      <div>
        <h3 class="mb-4 text-sm font-bold">Curriculum</h3>
        <ul class="text-xs text-text-dim flex flex-col justify-start items-start gap-2">
          <li v-for="link in curriculum" :key="link.href">
            <a :href="link.href" class="hover:text-text" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </div>
    <div class="max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-2 text-xs text-text-dim border-t border-surface">
      <p>
        © {{ year }}
        <a href="https://github.com/DaRKkem" target="_blank" rel="noopener noreferrer">Damien Rossi</a>
      </p>
      <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
    </div>
  </footer>
</template>

<!-- Hero.svelte Component -->

<script>
  import GradientBackground from "../ui/GradientBackground.svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";
  import Button from "../ui/Button.svelte";
  import StatCard from "../cards/StatCard.svelte";

  const stats = [
    { value: "10K+", label: "Active agents" },
    { value: "99.9%", label: "Uptime" },
    { value: "50M+", label: "Tasks automated" },
    { value: "24/7", label: "Support" },
  ];
</script>

<section
  id="hero-section"
  class="relative pt-36 pb-24 flex flex-col justify-center items-center border-b border-surface bg-bg overflow-hidden"
>
  <!-- Gradient Background -->
  <GradientBackground />

  <div class="container-page">
    <!-- Eyebrow -->
    <SectionBadge>The future of coding</SectionBadge>

    <!-- Title -->
    <SectionTitle as="h1" class="text-5xl md:text-7xl">
      Build smarter workflows
      <span class="block text-accent-soft">with Agentic AI</span>
    </SectionTitle>

    <!-- Intro -->
    <p class="section-intro">
      Create autonomous AI agents that think, plan, and execute complex tasks. Transform your
      business with intelligent automation.
    </p>

    <!-- Buttons -->
    <div class="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
      <Button href="https://www.holbertonschool.fr/">
        Start learning with Holberton School →
      </Button>
      <Button href="https://www.holbertonschool.fr/methodologie" variant="ghost">
        Methodology
      </Button>
    </div>

    <!-- Stats -->
    <div class="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
      {#each stats as stat (stat.label)}
        <StatCard value={stat.value} label={stat.label} />
      {/each}
    </div>
  </div>
</section>

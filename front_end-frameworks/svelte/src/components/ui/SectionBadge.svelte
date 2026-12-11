<!-- SectionBadge.svelte Component -->

<script>
  let { children } = $props();
</script>

<p class="badge">
  <span class="block text-[8px]">✦</span>
  {@render children()}
  <span class="block text-[8px]">✦</span>
</p>

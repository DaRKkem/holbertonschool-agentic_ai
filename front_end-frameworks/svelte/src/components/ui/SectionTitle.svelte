<!-- SectionTitle.svelte Component -->

<script>
  let { as = "h2", class: className = "", children } = $props();
</script>

<!-- <svelte:element this> renders the tag given in "as" (h1, h2...) -->
<svelte:element this={as} class="section-title {className}">
  {@render children()}
</svelte:element>

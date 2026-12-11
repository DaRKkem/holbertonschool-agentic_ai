<!-- Button.svelte Component -->

<script>
  // "class" is a reserved word in JS, so it is renamed to className
  let { href, variant = "primary", class: className = "", children } = $props();
</script>

<a
  {href}
  class="btn-{variant} {className}"
  target="_blank"
  rel="noopener noreferrer"
>
  {@render children()}
</a>

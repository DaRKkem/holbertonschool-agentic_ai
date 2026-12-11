<!-- SocialLink.svelte Component -->

<script>
  let { href, label, icon } = $props();
</script>

<a
  {href}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={label}
  class="w-8 h-8 flex-center rounded-md border border-line bg-bg hover:bg-accent transition"
>
  <i class="bi {icon}"></i>
</a>

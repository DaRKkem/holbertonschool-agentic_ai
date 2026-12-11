<!-- FeatureCard.svelte Component -->

<script>
  // The icon is a component: a capitalized name lets us use it as a tag
  let { icon: Icon, title, description } = $props();
</script>

<article class="card p-8 flex flex-col justify-start items-start gap-4 text-start">
  <!-- Icon -->
  <div class="icon-box w-8 h-8">
    <Icon class="w-5 h-5" />
  </div>

  <!-- Content -->
  <h3 class="text-sm font-bold">{title}</h3>
  <p class="-mt-3 text-sm text-text-dim">{description}</p>
</article>

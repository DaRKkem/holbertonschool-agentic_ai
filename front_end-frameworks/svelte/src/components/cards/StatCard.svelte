<!-- StatCard.svelte Component -->

<script>
  let { value, label } = $props();
</script>

<div class="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
  <strong class="block text-4xl font-black text-accent-soft">{value}</strong>
  <span class="block mt-1 text-xs text-text-dim">{label}</span>
</div>

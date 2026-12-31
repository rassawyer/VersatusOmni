<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/images/favicon.png';
	import '$lib/styles/global.css';
	import '$lib/assets/fonts/Inter-VF.woff2';
	import '$lib/assets/fonts/JetBrainsMono-VF.woff2';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<div class="flex min-h-dvh flex-col">
	<main class="grow pt-4">
		{@render children()}
	</main>
	<footer class="mx-auto w-full max-w-[70ch] px-5 pb-10 text-center">
		<div class="border-t border-current/30 pt-6">
			<p class="text-3xl" lang="la">Fides · Probitas</p>
			<p class="mt-2 text-xl">Faith and integrity.</p>
		</div>
	</footer>
</div>

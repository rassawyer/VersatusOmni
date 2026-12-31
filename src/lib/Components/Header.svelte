<script lang="ts">
	import Nav from '$lib/Components/Nav.svelte';
	import { resolve } from '$app/paths';

	let { showPortrait = false }: { showPortrait?: boolean } = $props();
</script>

<div>
	<a href={resolve('/')} class="group flex shrink-0 justify-center" aria-label="Home">
		{#if showPortrait}
			<enhanced:img
				src="/src/lib/assets/images/RobbieSquareAged512.png"
				class="portrait h-[10em] w-auto"
				alt="Robert Sawyer"
			/>
		{:else}
			<enhanced:img
				src="/src/lib/assets/images/logo.png"
				class="h-[10em] w-auto"
				alt="Versatus Omni"
			/>
		{/if}
	</a>

	<div class="flex justify-center">
		<Nav />
	</div>
</div>

<style>
	.portrait {
		border: 4px solid rgba(48, 42, 34, 0.45);
		padding: 6px;
		background: rgba(255, 255, 255, 0.08);
		box-shadow: 1px 2px 4px rgba(0, 0, 0, 0.15);
	}
</style>

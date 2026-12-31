<script lang="ts">
	import Header from '$lib/Components/Header.svelte';
	import type { PageProps } from './$types';
	import { asset } from '$app/paths';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Certifications | Versatus Omni</title>
</svelte:head>

<Header />

<section class="mx-auto max-w-6xl px-5 py-10" aria-labelledby="certifications">
	<h1 id="certifications" class="mb-6 text-3xl font-bold">Certifications</h1>
	{#if data.certifications.length}
		<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.certifications as cert (cert.pdf)}
				<li
					class="group relative flex flex-col overflow-hidden rounded-xl border border-black/20 bg-[#faf6ef] shadow-sm transition-shadow focus-within:outline-3 focus-within:outline-offset-4 hover:shadow-lg"
				>
					{#if cert.thumbnail}
						<img
							src={asset(cert.thumbnail)}
							alt=""
							loading="lazy"
							class="aspect-[4/3] w-full bg-white object-contain p-3"
						/>
					{:else}
						<iframe
							title={cert.title}
							aria-hidden="true"
							tabindex="-1"
							loading="lazy"
							class="pointer-events-none aspect-[4/3] w-full bg-white"
							src={asset(cert.pdf) + '#toolbar=0&navpanes=0&view=Fit'}
						></iframe>
					{/if}
					<div class="flex grow flex-col p-5">
						<h2 class="mb-3 text-xl font-bold wrap-anywhere">{cert.title}</h2>
						<a
							href={asset(cert.pdf)}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-auto pt-5 font-semibold underline underline-offset-4 group-hover:decoration-2 after:absolute after:inset-0"
						>
							View certificate <span class="sr-only">{cert.title}</span> (PDF)
							<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>
						</a>
					</div>
				</li>
			{/each}
		</ul>
	{:else}
		<p>No certificates have been added yet.</p>
	{/if}
</section>

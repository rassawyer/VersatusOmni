<script lang="ts">
	import Header from '$lib/Components/Header.svelte';
	import type { PageProps } from './$types';
	import { asset } from '$app/paths';

	const formatDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Certifications | Versatus Omni</title>
</svelte:head>

<Header />

{#snippet dateRow(label: string, date: string)}
	<div class="flex flex-wrap justify-between gap-x-3">
		<dt>{label}</dt>
		<dd class="font-medium tabular-nums">
			<time datetime={date}>{formatDate.format(new Date(date))}</time>
		</dd>
	</div>
{/snippet}

{#snippet gallery(certificates: PageProps['data']['certifications'])}
	{#if certificates.length}
		<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each certificates as cert (cert.pdf)}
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
						<h3 class="mb-3 text-xl font-bold wrap-anywhere">{cert.title}</h3>
						{#if cert.firstIssued || cert.issued || cert.expires}
							<dl class="space-y-1 text-sm">
								{#if cert.firstIssued}
									{@render dateRow('First issued', cert.firstIssued)}
								{/if}
								{#if cert.issued && cert.issued !== cert.firstIssued}
									{@render dateRow(
										cert.firstIssued ? 'Current version issued' : 'Issued',
										cert.issued
									)}
								{/if}
								{#if cert.expires}
									{@render dateRow('Expiration date', cert.expires)}
								{/if}
							</dl>
						{/if}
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
{/snippet}

<div class="mx-auto max-w-6xl px-5 py-10">
	<h1 class="mb-8 text-3xl font-bold">Certifications</h1>
	<section aria-labelledby="current">
		<h2 id="current" class="mb-5 text-2xl font-semibold">Current Certifications</h2>
		{@render gallery(data.certifications)}
	</section>
	<section class="mt-12 border-t border-black/25 pt-8" aria-labelledby="historical">
		<h2 id="historical" class="mb-5 text-2xl font-semibold">Historical Certifications</h2>
		{@render gallery(data.historical)}
	</section>
</div>

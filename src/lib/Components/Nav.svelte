<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';

	const pages = [
		{ label: 'Home', path: '/' },
		{ label: 'About', path: '/About' },
		{ label: 'Certs', path: '/Certs' }
	] as const;
	const groups = ['Projects', 'Downloads'] as const;
	type Group = (typeof groups)[number];

	let isOpen = $state(false);
	let expanded = $state<Group | null>(null);
	let menuButton: HTMLButtonElement;

	onMount(() => {
		const desktop = window.matchMedia('(min-width: 48rem)');
		desktop.addEventListener('change', closeMenu);
		return () => desktop.removeEventListener('change', closeMenu);
	});

	function closeMenu() {
		isOpen = false;
		expanded = null;
	}

	function handleKey(event: KeyboardEvent) {
		if (event.key !== 'Escape') return;
		if (expanded) {
			document.getElementById('toggle-' + expanded)?.focus();
			expanded = null;
		} else if (isOpen) {
			menuButton.focus();
			closeMenu();
		}
	}
</script>

<svelte:window onkeydown={handleKey} />

<nav
	aria-label="Main"
	class="sticky top-0 z-10 w-full max-w-3/4 border-b border-[#333]/10 bg-[#c1a882]/95 shadow-sm backdrop-blur-md"
	onfocusout={(event) => {
		if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget))
			closeMenu();
	}}
>
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-16 items-center md:hidden">
			<button
				type="button"
				bind:this={menuButton}
				class="p-3"
				aria-label="Toggle menu"
				aria-expanded={isOpen}
				aria-controls="main-links"
				onclick={() => {
					expanded = null;
					isOpen = !isOpen;
				}}
			>
				<svg
					class="size-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					aria-hidden="true"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
					/>
				</svg>
			</button>
		</div>
		<ul
			id="main-links"
			class="pb-3 text-xl font-bold md:flex md:h-16 md:items-center md:justify-between md:pb-0"
			class:hidden={!isOpen}
		>
			{#each pages as link (link.path)}
				<li>
					<a
						href={resolve(link.path)}
						aria-current={page.url.pathname === link.path ? 'page' : undefined}
						onclick={closeMenu}>{link.label}</a
					>
				</li>
			{/each}
			{#each groups as group (group)}
				<li
					class="relative"
					onpointerenter={(event) => {
						if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 48rem)').matches)
							expanded = group;
					}}
					onpointerleave={(event) => {
						if (event.pointerType === 'mouse' && expanded === group && !isOpen) expanded = null;
					}}
					onfocusout={(event) => {
						if (
							expanded === group &&
							event.relatedTarget instanceof Node &&
							!event.currentTarget.contains(event.relatedTarget)
						)
							expanded = null;
					}}
				>
					<button
						type="button"
						id={'toggle-' + group}
						aria-expanded={expanded === group}
						onclick={() => (expanded = expanded === group ? null : group)}
					>
						{group}
					</button>
					{#if expanded === group}
						<ul
							class="border border-[#62594f] bg-[#f3eadc] px-3 text-[#62594f] md:absolute md:top-full md:min-w-max {group ===
							'Downloads'
								? 'md:right-0'
								: 'md:left-0'}"
						>
							{#if group === 'Projects'}
								{#each ['Professional', 'Personal'] as project (project)}
									{@const path =
										project === 'Professional' ? '/Projects/Professional' : '/Projects/Personal'}
									<li>
										<a
											href={resolve(path)}
											aria-current={page.url.pathname === path ? 'page' : undefined}
											onclick={closeMenu}>{project}</a
										>
									</li>
								{/each}
							{:else}
								{#each ['Resumé', 'Work History'] as label (label)}
									<li>
										<a href={asset('/Downloads/resume.pdf')} onclick={closeMenu}
											>{label} <span class="text-xs">(PDF)</span></a
										>
									</li>
								{/each}
							{/if}
						</ul>
					{/if}
				</li>
			{/each}
		</ul>
	</div>
</nav>

<style>
	li > :is(a, button) {
		display: block;
		width: 100%;
		padding-block: 0.5rem;
		text-align: left;
		cursor: pointer;
	}
	:is(a, button):hover,
	a[aria-current] {
		color: black;
	}
	a[aria-current] {
		text-decoration: underline 2px;
		text-underline-offset: 4px;
	}
</style>

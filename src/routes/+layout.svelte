<script>
	import favicon from '$lib/assets/favicon.svg';
	import { theme } from '$lib/stores/theme.svelte';
	import '$lib/scss/styles.scss';

	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="stylesheet" href="/css/{theme.current}.css" />
</svelte:head>

<Header />
<main>
	{@render children?.()}
</main>
<Footer />

<style>
	:global(body) {
		background-color: var(--bg);
		color: var(--color);
	}
</style>

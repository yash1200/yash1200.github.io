<script lang="ts">
	import '@fontsource-variable/geist';
	import '@fontsource-variable/geist-mono';
	import geistLatin from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<!-- Only the Latin Geist file: every line above the fold uses it -->
	<link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" href={geistLatin} />
	<link rel="canonical" href="https://yash1200.github.io/" />
	<title>Yash Johri, full-stack & AI engineer</title>
	<meta
		name="description"
		content="Yash Johri is a senior full-stack and AI engineer building web, desktop and AI products."
	/>
	<meta property="og:title" content="Yash Johri, full-stack & AI engineer" />
	<meta property="og:description" content="Yash Johri builds payment systems, AI tutors, and voice and video pipelines end to end." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://yash1200.github.io/" />
	<meta property="og:image" content="https://yash1200.github.io/profile.jpg" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:creator" content="@YashJohri17" />
</svelte:head>

{@render children()}

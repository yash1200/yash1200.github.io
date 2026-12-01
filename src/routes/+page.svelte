<script lang="ts">
	import Nav from '#lib/components/Nav.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Experience from '#lib/components/Experience.svelte';
	import Projects from '#lib/components/Projects.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Achievements from '#lib/components/Achievements.svelte';
	import Contact from '#lib/components/Contact.svelte';
</script>

<Nav />
<main id="content" tabindex="-1">
	<Hero />
	<Experience />
	<Projects />
	<Stack />
	<Achievements />
	<Contact />
</main>

<!-- Outside <main> so it is exposed as the page's contentinfo landmark -->
<footer class="container">
	<p>© {new Date().getFullYear()} Yash Johri</p>
</footer>

<style>
	footer {
		padding-block: 28px 40px;
		color: var(--muted);
		font-size: 0.875rem;
	}
</style>

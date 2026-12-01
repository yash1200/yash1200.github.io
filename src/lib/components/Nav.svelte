<script lang="ts">
	import List from 'phosphor-svelte/lib/List';
	import { email } from '#lib/content.js';

	const links = [
		{ href: '#work', label: 'Work' },
		{ href: '#projects', label: 'Projects' },
		{ href: '#stack', label: 'Stack' },
		{ href: '#contact', label: 'Contact' }
	];

	let menu: HTMLElement;

	// popover="auto" doesn't close on an in-page link, so close it once a section is picked
	function close() {
		if (menu.matches(':popover-open')) menu.hidePopover();
	}
</script>

<header>
	<a class="skip-link visually-hidden" href="#content">Skip to content</a>
	<nav aria-label="Primary">
		<a href="#top" class="brand">Yash Johri</a>
		<button class="menu-button" type="button" popovertarget="site-menu" aria-controls="site-menu">
			<List size={18} aria-hidden="true" /> <span>Menu</span>
		</button>
		<ul id="site-menu" popover="auto" bind:this={menu}>
			{#each links as link (link.href)}
				<li><a href={link.href} onclick={close}>{link.label}</a></li>
			{/each}
		</ul>
		<a class="btn btn-primary cta" href="mailto:{email}">Email me</a>
	</nav>
</header>

<style>
	/* Floating island: the header is a transparent rail, only the pill takes clicks */
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		justify-content: center;
		padding: 16px 16px 0;
		pointer-events: none;
	}
	.skip-link {
		position: absolute;
		inset-block-start: 16px;
		inset-inline-start: 16px;
		z-index: 1;
		pointer-events: auto;
		padding: 10px 18px;
		border-radius: 999px;
		background: var(--accent);
		color: var(--on-accent);
		font-weight: 500;
	}
	nav {
		pointer-events: auto;
		display: flex;
		align-items: center;
		gap: 28px;
		padding: 6px 6px 6px 22px;
		border-radius: 999px;
		background: color-mix(in oklab, var(--surface) 72%, transparent);
		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);
		box-shadow:
			inset 0 0 0 1px var(--line),
			inset 0 1px 0 var(--sheen),
			0 20px 40px -24px var(--shadow-deep);
	}
	.brand {
		font-weight: 600;
		letter-spacing: -0.02em;
	}
	ul a {
		display: block;
		padding: 8px 14px;
		border-radius: 999px;
		color: var(--muted);
		font-size: 0.9375rem;
		transition:
			color 0.4s var(--ease),
			background-color 0.4s var(--ease);
	}
	ul a:hover {
		color: var(--text);
		background: color-mix(in oklab, var(--text) 7%, transparent);
	}
	.cta {
		min-block-size: 40px;
		padding-inline: 18px;
		font-size: 0.9375rem;
	}

	/* Wide: the popover list is reset to an inline row and the menu button is hidden.
	   shortcut: fixed 768px breakpoint, not the navbar guide's measured fit; switch to
	   measuring the row if links are added or translated. */
	.menu-button {
		display: none;
	}
	ul[popover] {
		position: static;
		display: flex;
		gap: 2px;
		inset: auto;
		width: auto;
		height: auto;
		margin: 0;
		padding: 0;
		border: 0;
		overflow: visible;
		background: transparent;
		color: inherit;
	}

	@media (max-width: 767px) {
		nav {
			width: 100%;
			justify-content: space-between;
			gap: 8px;
		}
		.brand {
			margin-inline-end: auto;
		}
		.menu-button {
			display: inline-flex;
			align-items: center;
			gap: 8px;
			min-block-size: 40px;
			padding-inline: 14px;
			border: 1px solid var(--line);
			border-radius: 999px;
			background: none;
			color: var(--text);
			font: inherit;
			font-size: 0.9375rem;
			cursor: pointer;
			anchor-name: --menu-button;
		}
		ul[popover] {
			position: fixed;
			/* Browsers without anchor() keep the first value, roughly the header height */
			inset-block-start: 72px;
			inset-block-start: anchor(--menu-button bottom);
			inset-inline-end: 16px;
			inset-inline-start: auto;
			inline-size: min(80dvw, 16rem);
			max-block-size: calc(100dvh - 6rem);
			margin-block-start: 8px;
			padding: 6px;
			flex-direction: column;
			overflow: auto;
			border-radius: var(--radius);
			background: var(--surface);
			box-shadow:
				inset 0 0 0 1px var(--line),
				0 20px 40px -24px var(--shadow-deep);
		}
		ul[popover]:not(:popover-open) {
			display: none;
		}
		ul a {
			padding: 12px 16px;
			font-size: 1rem;
		}
	}
	/* No Popover API (pre-2023 browsers): keep the old phone layout, links hidden */
	@supports not selector(:popover-open) {
		@media (max-width: 767px) {
			.menu-button,
			ul[popover] {
				display: none;
			}
		}
	}

	@media (prefers-reduced-transparency: reduce) {
		nav {
			background: var(--surface);
			backdrop-filter: none;
		}
	}
	@media (forced-colors: active) {
		nav,
		ul[popover] {
			border: 1px solid CanvasText;
		}
	}
</style>

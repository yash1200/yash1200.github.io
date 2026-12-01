<script lang="ts">
	import Copy from 'phosphor-svelte/lib/Copy';
	import Check from 'phosphor-svelte/lib/Check';
	import EnvelopeSimple from 'phosphor-svelte/lib/EnvelopeSimple';
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import GithubLogo from 'phosphor-svelte/lib/GithubLogo';
	import LinkedinLogo from 'phosphor-svelte/lib/LinkedinLogo';
	import XLogo from 'phosphor-svelte/lib/XLogo';
	import MediumLogo from 'phosphor-svelte/lib/MediumLogo';
	import InstagramLogo from 'phosphor-svelte/lib/InstagramLogo';
	import { email, socials } from '#lib/content.js';
	import { reveal } from '#lib/reveal.js';

	const icons = { GitHub: GithubLogo, LinkedIn: LinkedinLogo, X: XLogo, Medium: MediumLogo, Instagram: InstagramLogo };

	let copied = $state(false);
	let status = $state('');
	let last = '';
	let timer: ReturnType<typeof setTimeout>;

	// The result goes to a role="status" sibling: a live region inside a button isn't reliably announced
	async function copy() {
		let ok = true;
		try {
			await navigator.clipboard.writeText(email);
		} catch {
			ok = false;
		}
		copied = ok;
		status = '';
		let message = ok ? 'Copied' : 'Copy failed';
		if (message === last) message += ' '; // VoiceOver skips a repeat of the same text
		last = message;
		requestAnimationFrame(() => (status = message));
		clearTimeout(timer);
		timer = setTimeout(() => ((copied = false), (status = '')), 2000);
	}
</script>

<section id="contact" tabindex="-1">
	<div class="container">
		<div class="panel tint shell" {@attach reveal()}>
			<div class="main">
				<h2>Get in touch</h2>
				<p class="lede">Email is the fastest way to reach me about a role, a project or anything else.</p>
				<a class="email" href="mailto:{email}">{email}</a>
				<div class="actions">
					<a class="btn btn-primary" href="mailto:{email}">Email me <span class="ico"><EnvelopeSimple size={16} weight="bold" aria-hidden="true" /></span></a>
					<button type="button" class="btn btn-ghost" onclick={copy}>
						{#if copied}<Check size={18} weight="bold" aria-hidden="true" />{:else}<Copy size={18} weight="light" aria-hidden="true" />{/if}
						Copy address
					</button>
					<span class="status" role="status">{status}</span>
				</div>
			</div>

			<ul class="socials" role="list">
				{#each socials as s, i (s.label)}
					{@const Icon = icons[s.label]}
					<li {@attach reveal(i + 1)}>
						<a href={s.href} target="_blank" rel="noreferrer">
							<Icon size={22} weight="light" aria-hidden="true" />
							<span class="name">{s.label}</span>
							<span class="handle">{s.handle}</span>
							<ArrowUpRight size={16} class="arrow" aria-hidden="true" />
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.panel {
		display: grid;
		grid-template-columns: 1.35fr 1fr;
		gap: clamp(32px, 5vw, 72px);
		padding: clamp(28px, 5vw, 64px);
		border-radius: var(--radius);
	}
	h2 {
		margin-bottom: 16px;
	}
	.lede {
		color: var(--muted);
		max-width: 44ch;
		font-size: 1.0625rem;
	}
	.email {
		position: relative;
		display: inline-block;
		margin-top: 40px;
		font-size: clamp(1.375rem, 0.6875rem + 2.3vw, 2.5rem);
		font-weight: 600;
		letter-spacing: -0.035em;
		line-height: 1.2;
		overflow-wrap: anywhere;
		transition: color 0.3s var(--ease);
	}
	/* Underline grows with scale (compositor-only) rather than background-size */
	.email::after {
		content: '';
		position: absolute;
		inset: auto 0 0;
		height: 2px;
		background: var(--accent);
		scale: 0 1;
		transform-origin: left;
	}
	.email:hover {
		color: var(--accent-text);
	}
	.email:hover::after {
		scale: 1 1;
	}
	@media (prefers-reduced-motion: no-preference) {
		.email::after {
			transition: scale 0.6s var(--ease);
		}
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
		margin-top: 28px;
	}
	button {
		font: inherit;
		background: none;
		cursor: pointer;
	}
	.status {
		color: var(--muted);
		font-size: 0.875rem;
	}

	.socials {
		align-self: center;
	}
	.socials li + li {
		border-top: 1px solid var(--line);
	}
	.socials a {
		display: grid;
		grid-template-columns: auto 1fr auto auto;
		align-items: center;
		gap: 14px;
		padding-block: 16px;
		color: var(--muted);
		transition: color 0.3s var(--ease);
	}
	.name {
		color: var(--text);
		font-weight: 500;
	}
	.handle {
		font-family: var(--mono);
		font-size: 0.8125rem;
	}
	.socials :global(.arrow) {
		opacity: 0;
		transition: opacity 0.3s var(--ease);
	}
	.socials a:hover {
		color: var(--accent-text);
	}
	.socials a:hover :global(.arrow),
	.socials a:focus-visible :global(.arrow) {
		opacity: 1;
	}
	@media (prefers-reduced-motion: no-preference) {
		.name {
			transition: translate 0.4s var(--ease);
		}
		.socials :global(.arrow) {
			translate: -6px 0;
			transition:
				opacity 0.3s var(--ease),
				translate 0.4s var(--ease);
		}
		.socials a:hover .name {
			translate: 4px 0;
		}
		.socials a:hover :global(.arrow),
		.socials a:focus-visible :global(.arrow) {
			translate: 0 0;
		}
	}
	/* No hover on touch screens, so the arrows are always shown there */
	@media (hover: none) {
		.socials :global(.arrow) {
			opacity: 1;
			translate: 0 0;
		}
	}

	@container (max-width: 851px) {
		.panel {
			grid-template-columns: 1fr;
		}
	}
	@container (max-width: 447px) {
		.handle {
			display: none;
		}
	}
</style>

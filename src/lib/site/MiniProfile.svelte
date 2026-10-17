<script lang="ts">
	import type { Theme } from '$lib/themes';
	import { themeVars } from '$lib/themes';
	import { ArrowUpRight } from 'lucide-svelte';

	/**
	 * A miniature profile card — the same visual language as the real
	 * `/[user]` page, shrunk down for the landing page's theme gallery and
	 * hero mockups. Purely presentational.
	 */
	export let theme: Theme;
	export let initials: string;
	export let avatar: string;
	export let name: string;
	export let handle: string;
	export let links: { title: string; highlight?: boolean }[] = [];
	export let compact = false;
</script>

<div class="card" class:compact style={themeVars(theme)}>
	<div class="glow" aria-hidden="true"></div>
	<div class="avatar" style="background: {avatar}"><span>{initials}</span></div>
	<div class="name">{name}</div>
	<div class="handle">@{handle}</div>
	<div class="links">
		{#each links as link (link.title)}
			<div class="link" class:highlight={link.highlight}>
				<span class="dot" aria-hidden="true"></span>
				<span class="title">{link.title}</span>
				<ArrowUpRight size={12} aria-hidden="true" />
			</div>
		{/each}
	</div>
</div>

<style>
	.card {
		position: relative;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: var(--t-page);
		color: var(--t-text);
		border-radius: 18px;
		padding: 1.4rem 1.1rem;
		width: 100%;
	}
	.card.compact {
		border-radius: 14px;
		padding: 1rem 0.8rem;
	}

	.glow {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(16rem 10rem at 50% -3rem, var(--t-glow), transparent 75%);
	}

	.avatar {
		position: relative;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		border: 1px solid var(--t-border);
		box-shadow: 0 8px 22px -8px var(--t-glow);
		margin-top: 0.4rem;
	}
	.compact .avatar {
		width: 34px;
		height: 34px;
	}
	.avatar span {
		font-size: 0.85rem;
		font-weight: 700;
		color: #fff;
		text-shadow: 0 1px 5px rgba(0, 0, 0, 0.35);
	}
	.compact .avatar span {
		font-size: 0.7rem;
	}

	.name {
		position: relative;
		margin-top: 0.55rem;
		font-size: 0.82rem;
		font-weight: 650;
		letter-spacing: -0.01em;
	}
	.handle {
		position: relative;
		margin-top: 0.1rem;
		font-size: 0.68rem;
		color: var(--t-muted);
	}

	.links {
		position: relative;
		width: 100%;
		margin-top: 0.8rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.link {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.45rem 0.55rem;
		border-radius: 9px;
		background: var(--t-card);
		border: 1px solid var(--t-border);
		font-size: 0.7rem;
		font-weight: 550;
	}
	.compact .link {
		padding: 0.35rem 0.45rem;
		font-size: 0.62rem;
		gap: 0.35rem;
		border-radius: 7px;
	}
	.link.highlight {
		background: linear-gradient(120deg, var(--t-accent), var(--t-accent-2));
		border-color: transparent;
		color: #fff;
	}

	.dot {
		flex: none;
		width: 14px;
		height: 14px;
		border-radius: 5px;
		background: var(--t-card);
		border: 1px solid var(--t-border);
	}
	.link.highlight .dot {
		background: rgba(255, 255, 255, 0.25);
		border-color: rgba(255, 255, 255, 0.35);
	}

	.title {
		flex: 1;
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.link svg {
		flex: none;
		opacity: 0.6;
	}
</style>

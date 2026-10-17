<script lang="ts">
	import { onMount } from 'svelte';
	import {
		ArrowUpRight,
		Briefcase,
		Mail,
		PenLine,
		Code,
		Heart,
		BookOpen,
		CalendarDays,
		Archive,
		Gift,
		Sparkles,
		Palette,
		CircleQuestionMark,
		Globe,
		Eye,
		Link2
	} from 'lucide-svelte';
	import BrandIcon from './BrandIcon.svelte';
	import type { DemoUser } from '$lib/demo';
	import { THEMES, themeVars, type Theme } from '$lib/themes';

	export let user: DemoUser;
	export let theme: Theme;

	const LINK_ICONS: Record<string, typeof Globe> = {
		briefcase: Briefcase,
		mail: Mail,
		pen: PenLine,
		code: Code,
		heart: Heart,
		book: BookOpen,
		calendar: CalendarDays,
		archive: Archive,
		gift: Gift,
		sparkles: Sparkles,
		palette: Palette,
		help: CircleQuestionMark,
		globe: Globe
	};

	// Animated view counter (skipped under prefers-reduced-motion).
	let views = user.views;
	onMount(() => {
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) return;
		const target = user.views;
		const start = performance.now();
		const dur = 1400;
		let raf: number;
		const tick = (now: number) => {
			const p = Math.min(1, (now - start) / dur);
			const eased = 1 - Math.pow(1 - p, 4);
			views = Math.round(target * eased);
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});
</script>

<div class="page" style={themeVars(theme)}>
	<div class="glow" aria-hidden="true"></div>

	<main class="content">
		<a class="demo-note" href="/#features" rel="noopener">
			<span class="demo-dot" aria-hidden="true"></span>
			Demo profile · content is illustrative
		</a>

		<header class="identity" style="--i: 0">
			<div class="avatar" style="background: {user.avatar}">
				<span>{user.initials}</span>
			</div>
			<h1>{user.name}</h1>
			<p class="handle">@{user.username}</p>
			<p class="bio">{user.bio}</p>
			<div class="views" title="Views are simulated demo data">
				<Eye size={14} />
				<span>{views.toLocaleString('en-US')}</span>
				<span class="views-label">profile views</span>
			</div>
		</header>

		<ul class="links">
			{#each user.links as link, i (link.title)}
				<li style="--i: {i + 1}">
					<a
						href={link.url}
						target={link.url.startsWith('http') ? '_blank' : undefined}
						rel="noopener noreferrer"
						class:highlight={link.highlight}
					>
						<span class="icon" aria-hidden="true">
							<svelte:component this={LINK_ICONS[link.icon] ?? Globe} size={18} />
						</span>
						<span class="titles">
							<span class="title">{link.title}</span>
							{#if link.subtitle}<span class="subtitle">{link.subtitle}</span>{/if}
						</span>
						<ArrowUpRight class="arrow" size={17} aria-hidden="true" />
					</a>
				</li>
			{/each}
		</ul>

		<div class="socials" style="--i: {user.links.length + 1}">
			{#each user.socials as social (social.name)}
				<a href={social.url} rel="noopener noreferrer" aria-label={social.name}>
					<BrandIcon name={social.icon} size={17} />
				</a>
			{/each}
		</div>

		<nav class="themes" style="--i: {user.links.length + 2}" aria-label="Switch theme">
			<span class="themes-label">Theme</span>
			{#each THEMES as t (t.id)}
				<a
					href="?theme={t.id}"
					title={t.name}
					class="swatch"
					class:active={t.id === theme.id}
					style="background: linear-gradient(135deg, {t.accent}, {t.accent2});"
				>
					<span class="visually-hidden">{t.name}</span>
				</a>
			{/each}
		</nav>

		<footer class="made" style="--i: {user.links.length + 3}">
			<a href="/">
				<span class="made-logo" aria-hidden="true"><Link2 size={12} /></span>
				Built with <strong>LinkNexus</strong>
			</a>
		</footer>
	</main>
</div>

<style>
	.page {
		min-height: 100vh;
		background: var(--t-page);
		color: var(--t-text);
		position: relative;
		overflow-x: clip;
	}

	.glow {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background:
			radial-gradient(42rem 28rem at 50% -8rem, var(--t-glow), transparent 70%),
			radial-gradient(30rem 22rem at 85% 110%, var(--t-glow), transparent 70%);
		opacity: 0.9;
	}

	.content {
		position: relative;
		max-width: 34rem;
		margin: 0 auto;
		padding: 3.5rem 1.25rem 4rem;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.demo-note {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		color: var(--t-muted);
		text-decoration: none;
		border: 1px solid var(--t-border);
		background: var(--t-card);
		padding: 0.35rem 0.7rem;
		border-radius: 999px;
		margin-bottom: 2.25rem;
		transition: color 0.2s, border-color 0.2s;
	}
	.demo-note:hover {
		color: var(--t-text);
		border-color: var(--t-accent);
	}
	.demo-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--t-accent);
		box-shadow: 0 0 8px var(--t-accent);
	}

	.identity {
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.avatar {
		width: 104px;
		height: 104px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		border: 1px solid var(--t-border);
		box-shadow: 0 0 0 4px var(--t-card), 0 12px 40px -8px var(--t-glow);
	}
	.avatar span {
		font-size: 2rem;
		font-weight: 700;
		color: #fff;
		letter-spacing: 0.02em;
		text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
	}

	h1 {
		margin: 1.1rem 0 0.15rem;
		font-size: 1.55rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.handle {
		margin: 0;
		color: var(--t-muted);
		font-size: 0.9rem;
		font-weight: 500;
	}

	.bio {
		margin: 0.9rem 0 0;
		color: var(--t-muted);
		font-size: 0.95rem;
		line-height: 1.6;
		max-width: 26rem;
	}

	.views {
		margin-top: 1.1rem;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--t-muted);
		border: 1px solid var(--t-border);
		background: var(--t-card);
		border-radius: 999px;
		padding: 0.35rem 0.75rem;
		font-variant-numeric: tabular-nums;
	}
	.views-label {
		font-weight: 500;
		opacity: 0.75;
	}

	.links {
		list-style: none;
		margin: 2.4rem 0 0;
		padding: 0;
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.links a {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.9rem 1rem;
		border-radius: 14px;
		background: var(--t-card);
		border: 1px solid var(--t-border);
		color: var(--t-text);
		text-decoration: none;
		backdrop-filter: blur(8px);
		transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), background 0.22s, border-color 0.22s,
			box-shadow 0.22s;
	}

	.links a:hover {
		transform: translateY(-2px);
		background: var(--t-card-hover);
		border-color: color-mix(in srgb, var(--t-accent) 55%, var(--t-border));
		box-shadow: 0 14px 34px -18px var(--t-glow);
	}

	.links a.highlight {
		background: linear-gradient(120deg, var(--t-accent), var(--t-accent-2));
		border-color: transparent;
		color: #fff;
		box-shadow: 0 16px 38px -14px var(--t-glow);
	}
	.links a.highlight:hover {
		background: linear-gradient(120deg, var(--t-accent), var(--t-accent-2));
	}

	.icon {
		flex: none;
		width: 38px;
		height: 38px;
		border-radius: 10px;
		display: grid;
		place-items: center;
		background: var(--t-card);
		border: 1px solid var(--t-border);
		color: var(--t-accent);
	}
	.links a.highlight .icon {
		background: rgba(255, 255, 255, 0.18);
		border-color: rgba(255, 255, 255, 0.25);
		color: #fff;
	}

	.titles {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
		min-width: 0;
		flex: 1;
	}
	.title {
		font-size: 0.95rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.subtitle {
		font-size: 0.78rem;
		color: var(--t-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.links a.highlight .subtitle {
		color: rgba(255, 255, 255, 0.82);
	}

	.arrow {
		flex: none;
		color: var(--t-muted);
		transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), color 0.22s;
	}
	.links a:hover .arrow {
		transform: translate(2px, -2px);
		color: var(--t-accent);
	}
	.links a.highlight .arrow,
	.links a.highlight:hover .arrow {
		color: #fff;
	}

	.socials {
		display: flex;
		gap: 0.55rem;
		margin-top: 1.6rem;
	}
	.socials a {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		color: var(--t-muted);
		border: 1px solid var(--t-border);
		background: var(--t-card);
		text-decoration: none;
		transition: color 0.2s, transform 0.2s, border-color 0.2s;
	}
	.socials a:hover {
		color: var(--t-text);
		border-color: var(--t-accent);
		transform: translateY(-2px);
	}

	.themes {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 2.2rem;
		padding: 0.45rem 0.7rem;
		border-radius: 999px;
		border: 1px solid var(--t-border);
		background: var(--t-card);
	}
	.themes-label {
		font-size: 0.72rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--t-muted);
		margin-right: 0.15rem;
	}
	.swatch {
		width: 18px;
		height: 18px;
		border-radius: 50%;
		border: 2px solid transparent;
		outline: 2px solid transparent;
		transition: transform 0.18s, outline-color 0.18s;
	}
	.swatch:hover {
		transform: scale(1.18);
	}
	.swatch.active {
		outline-color: var(--t-text);
		outline-offset: 2px;
	}

	.made {
		margin-top: 2.6rem;
	}
	.made a {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.78rem;
		color: var(--t-muted);
		text-decoration: none;
		border: 1px solid var(--t-border);
		background: var(--t-card);
		padding: 0.4rem 0.85rem;
		border-radius: 999px;
		transition: color 0.2s, border-color 0.2s;
	}
	.made a:hover {
		color: var(--t-text);
		border-color: var(--t-accent);
	}
	.made strong {
		color: var(--t-text);
		font-weight: 650;
	}
	.made-logo {
		display: grid;
		place-items: center;
		width: 18px;
		height: 18px;
		border-radius: 6px;
		background: linear-gradient(135deg, var(--t-accent), var(--t-accent-2));
		color: #fff;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		clip-path: inset(50%);
		overflow: hidden;
	}

	/* staggered entrance */
	.identity,
	.links li,
	.socials,
	.themes,
	.made {
		animation: rise 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
		animation-delay: calc(var(--i, 0) * 70ms);
	}
	.links li {
		display: block;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.identity,
		.links li,
		.socials,
		.themes,
		.made {
			animation: none;
		}
		.links a,
		.links a:hover {
			transition: none;
			transform: none;
		}
	}

	@media (max-width: 480px) {
		.content {
			padding-top: 2.5rem;
		}
		.avatar {
			width: 88px;
			height: 88px;
		}
	}
</style>

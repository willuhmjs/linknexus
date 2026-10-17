<script lang="ts">
	import { Link2 } from 'lucide-svelte';
	import BrandIcon from './BrandIcon.svelte';

	const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
		{
			title: 'Product',
			links: [
				{ label: 'Features', href: '/#features' },
				{ label: 'Themes', href: '/#themes' },
				{ label: 'Pricing', href: '/#pricing' },
				{ label: 'FAQ', href: '/#faq' }
			]
		},
		{
			title: 'Live demos',
			links: [
				{ label: 'A personal page', href: '/willuhmjs' },
				{ label: 'An organization page', href: '/pgsny' },
				{ label: 'The playground page', href: '/demo' }
			]
		},
		{
			title: 'Project',
			links: [
				{ label: 'Source code', href: 'https://github.com/willuhmjs/linknexus', external: true },
				{ label: 'Self-hosting guide', href: 'https://github.com/willuhmjs/linknexus#readme', external: true },
				{ label: 'License (MIT)', href: 'https://github.com/willuhmjs/linknexus/blob/main/LICENSE', external: true }
			]
		}
	];
</script>

<footer class="footer">
	<div class="inner">
		<div class="lead">
			<a class="brand" href="/">
				<span class="logo" aria-hidden="true"><Link2 size={15} /></span>
				<span>Link<span class="accent">Nexus</span></span>
			</a>
			<p>
				One page for every link you share. Make it yours with themes, analytics and your own
				domain — hosted by us or running on your own server.
			</p>
			<a class="gh" href="https://github.com/willuhmjs/linknexus" rel="noopener noreferrer">
				<BrandIcon name="github" size={15} />
				willuhmjs/linknexus
			</a>
		</div>

		<div class="cols">
			{#each columns as col (col.title)}
				<div class="col">
					<h4>{col.title}</h4>
					{#each col.links as link (link.label)}
						<a href={link.href} rel={link.external ? 'noopener noreferrer' : undefined}>
							{link.label}
						</a>
					{/each}
				</div>
			{/each}
		</div>
	</div>

	<div class="bottom">
		<span>© 2026 LinkNexus — a project by William Faircloth.</span>
		<span class="muted">Demo content is illustrative. Built with SvelteKit.</span>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid rgba(255, 255, 255, 0.07);
		background: #05060b;
		color: #9aa3b8;
	}

	.inner {
		max-width: 72rem;
		margin: 0 auto;
		padding: 3.5rem 1.5rem 2rem;
		display: grid;
		grid-template-columns: 1.3fr 2fr;
		gap: 3rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: #f2f4f9;
		text-decoration: none;
		font-weight: 700;
		font-size: 1rem;
		letter-spacing: -0.02em;
	}
	.logo {
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border-radius: 8px;
		color: #fff;
		background: linear-gradient(135deg, #6366f1, #22d3ee);
	}
	.accent {
		background: linear-gradient(90deg, #818cf8, #22d3ee);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.lead p {
		margin: 1rem 0 1.2rem;
		font-size: 0.88rem;
		line-height: 1.65;
		max-width: 22rem;
	}

	.gh {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: #c6cddd;
		text-decoration: none;
		font-size: 0.8rem;
		font-weight: 600;
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 9px;
		padding: 0.45rem 0.8rem;
		transition: border-color 0.2s, color 0.2s;
	}
	.gh:hover {
		color: #fff;
		border-color: rgba(255, 255, 255, 0.25);
	}

	.cols {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}
	h4 {
		margin: 0 0 1rem;
		font-size: 0.75rem;
		font-weight: 650;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: #6b7488;
	}
	.col a {
		display: block;
		color: #9aa3b8;
		text-decoration: none;
		font-size: 0.88rem;
		padding: 0.3rem 0;
		transition: color 0.2s;
	}
	.col a:hover {
		color: #f2f4f9;
	}

	.bottom {
		max-width: 72rem;
		margin: 0 auto;
		padding: 1.4rem 1.5rem 2.2rem;
		border-top: 1px solid rgba(255, 255, 255, 0.06);
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		font-size: 0.78rem;
	}
	.muted {
		color: #5b6478;
	}

	@media (max-width: 820px) {
		.inner {
			grid-template-columns: 1fr;
			gap: 2.2rem;
		}
	}
	@media (max-width: 520px) {
		.cols {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>

<script lang="ts">
	import { Link2, ArrowRight } from 'lucide-svelte';
	import BrandIcon from './BrandIcon.svelte';
</script>

<header class="nav">
	<div class="inner">
		<a class="brand" href="/">
			<span class="logo" aria-hidden="true"><Link2 size={16} /></span>
			<span class="brand-name">Link<span class="accent">Nexus</span></span>
		</a>

		<nav class="links" aria-label="Sections">
			<a href="#features">Features</a>
			<a href="#themes">Themes</a>
			<a href="#pricing">Pricing</a>
			<a href="#faq">FAQ</a>
		</nav>

		<div class="actions">
			<a class="ghost" href="https://github.com/willuhmjs/linknexus" rel="noopener noreferrer">
				<BrandIcon name="github" size={16} />
				<span>GitHub</span>
			</a>
			<a class="cta" href="/willuhmjs">
				<span>See a live page</span>
				<ArrowRight size={15} aria-hidden="true" />
			</a>
		</div>
	</div>
</header>

<style>
	.nav {
		position: sticky;
		top: 0;
		z-index: 50;
		backdrop-filter: blur(14px);
		background: rgba(7, 8, 13, 0.72);
		border-bottom: 1px solid rgba(255, 255, 255, 0.06);
	}

	.inner {
		max-width: 72rem;
		margin: 0 auto;
		padding: 0.85rem 1.5rem;
		display: flex;
		align-items: center;
		gap: 2rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		text-decoration: none;
		color: #f2f4f9;
	}
	.logo {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border-radius: 9px;
		color: #fff;
		background: linear-gradient(135deg, #6366f1, #22d3ee);
		box-shadow: 0 6px 20px -6px rgba(99, 102, 241, 0.7);
	}
	.brand-name {
		font-weight: 700;
		font-size: 1.02rem;
		letter-spacing: -0.02em;
	}
	.accent {
		background: linear-gradient(90deg, #818cf8, #22d3ee);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.links {
		display: flex;
		gap: 1.4rem;
		margin-left: auto;
	}
	.links a {
		color: #9aa3b8;
		text-decoration: none;
		font-size: 0.88rem;
		font-weight: 500;
		transition: color 0.2s;
	}
	.links a:hover {
		color: #f2f4f9;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}
	.ghost,
	.cta {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		text-decoration: none;
		font-size: 0.85rem;
		font-weight: 600;
		border-radius: 10px;
		padding: 0.5rem 0.9rem;
		transition: transform 0.2s, background 0.2s, border-color 0.2s, color 0.2s;
	}
	.ghost {
		color: #c6cddd;
		border: 1px solid rgba(255, 255, 255, 0.1);
		background: rgba(255, 255, 255, 0.03);
	}
	.ghost:hover {
		color: #fff;
		border-color: rgba(255, 255, 255, 0.22);
	}
	.cta {
		color: #fff;
		background: linear-gradient(120deg, #6366f1, #4f46e5 55%, #0ea5e9);
		box-shadow: 0 10px 28px -10px rgba(99, 102, 241, 0.8);
	}
	.cta:hover {
		transform: translateY(-1px);
		box-shadow: 0 14px 32px -10px rgba(99, 102, 241, 0.9);
	}

	@media (max-width: 760px) {
		.links {
			display: none;
		}
		.ghost span {
			display: none;
		}
		.ghost {
			padding: 0.5rem 0.6rem;
		}
	}
</style>

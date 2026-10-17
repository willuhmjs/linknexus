<script lang="ts">
	import {
		ArrowRight,
		ArrowDown,
		Check,
		Palette,
		ChartLine,
		QrCode,
		Globe,
		LayoutGrid,
		Server,
		Sparkles,
		Zap
	} from 'lucide-svelte';
	import SiteNav from '$lib/site/SiteNav.svelte';
	import SiteFooter from '$lib/site/SiteFooter.svelte';
	import MiniProfile from '$lib/site/MiniProfile.svelte';
	import QrGlyph from '$lib/site/QrGlyph.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { THEMES } from '$lib/themes';
	import { DEMO_USERS } from '$lib/demo';

	const will = DEMO_USERS[0];
	const demo = DEMO_USERS[2];

	const faqs = [
		{
			q: 'Do I need to know how to code to use LinkNexus?',
			a: 'No. You add links in a simple editor, pick a theme, tweak colors if you feel adventurous, and publish. Most pages take about two minutes. If you do want to customize everything — you own the code.'
		},
		{
			q: 'Is it really free?',
			a: 'Yes. The Free plan covers a personal page with your links, core themes and a linknexus.site address. Pro adds analytics, QR codes, your own domain and premium themes for $5/month. Self-hosting is free forever — it’s open source.'
		},
		{
			q: 'What makes this different from Linktree?',
			a: 'Design control (real theming, not three templates), analytics you can actually read, and no lock-in: LinkNexus runs on your server with your database if you ever want to leave our hosted service. It is the same product either way.'
		},
		{
			q: 'Can my page live on my own domain?',
			a: 'On Pro, yes — point a CNAME record at us and your page serves from links.yourorg.org with automatic HTTPS. On self-hosted installs it lives wherever you point DNS.'
		},
		{
			q: 'Who owns the data?',
			a: 'You do. Profile and click data stay exportable, and a self-hosted installation keeps everything in your own MongoDB. No selling data, no dark patterns, MIT license.'
		}
	];
</script>

<svelte:head>
	<title>LinkNexus — one link, every audience</title>
	<meta
		name="description"
		content="Create and manage your own social media reference landing page. Custom themes, analytics, QR codes and your own domain. Host personally or as a service."
	/>
	<meta property="og:title" content="LinkNexus — one link, every audience" />
	<meta
		property="og:description"
		content="Your links, beautifully connected. Themes, analytics, QR codes, custom domains. Open source and self-hostable."
	/>
	<meta name="theme-color" content="#07080d" />
</svelte:head>

<div class="site">
	<SiteNav />

	<!-- ============ HERO ============ -->
	<section class="hero">
		<div class="hero-bg" aria-hidden="true"></div>
		<div class="hero-grid-lines" aria-hidden="true"></div>

		<div class="hero-inner">
			<div class="copy">
				<div class="badge" use:reveal>
					<Sparkles size={13} aria-hidden="true" />
					Open source · Self-hostable · No lock-in
				</div>
				<h1 use:reveal={{ delay: 60 }}>
					One link.<br />Every <span class="grad">audience</span>.
				</h1>
				<p class="lede" use:reveal={{ delay: 120 }}>
					LinkNexus turns the pile of URLs you paste into bios, emails and flyers into a single
					page that looks like you mean it — custom themes, click analytics, QR codes and your
					own domain.
				</p>
				<div class="hero-cta" use:reveal={{ delay: 180 }}>
					<a class="cta" href="/willuhmjs">
						See a live profile <ArrowRight size={16} aria-hidden="true" />
					</a>
					<a class="ghost" href="#features">
						Explore features <ArrowDown size={15} aria-hidden="true" />
					</a>
				</div>
				<div class="try" use:reveal={{ delay: 240 }}>
					<span>Try the demos:</span>
					{#each DEMO_USERS as u (u.username)}
						<a href="/{u.username}">/{u.username}</a>
					{/each}
				</div>
			</div>

			<div class="mocks" use:reveal={{ delay: 140, y: 24 }}>
				<div class="browser">
					<div class="browser-bar">
						<span class="d r1"></span><span class="d r2"></span><span class="d r3"></span>
						<span class="url">linknexus.site/{will.username}</span>
					</div>
					<MiniProfile
						theme={THEMES[0]}
						initials={will.initials}
						avatar={will.avatar}
						name={will.name}
						handle={will.username}
						links={[
							{ title: 'Portfolio & case studies', highlight: true },
							{ title: 'Available for hire' },
							{ title: 'Writing' }
						]}
					/>
				</div>
				<div class="phone">
					<div class="notch" aria-hidden="true"></div>
					<MiniProfile
						compact
						theme={THEMES[1]}
						initials={demo.initials}
						avatar={demo.avatar}
						name={demo.name}
						handle={demo.username}
						links={[
							{ title: 'Get started', highlight: true },
							{ title: 'Browse themes' },
							{ title: 'FAQ' }
						]}
					/>
				</div>
				<div class="chip chip-a"><Zap size={13} aria-hidden="true" /> +24% clicks this week</div>
				<div class="chip chip-b"><Palette size={13} aria-hidden="true" /> Six themes, live in a click</div>
			</div>
		</div>
	</section>

	<!-- ============ BENTO FEATURES ============ -->
	<section class="section" id="features">
		<div class="section-head" use:reveal>
			<span class="eyebrow">Features</span>
			<h2>Everything a link page should have done <em>years</em> ago</h2>
			<p>Nothing experimental — just the details that make a link page feel finished.</p>
		</div>

		<div class="bento">
			<article class="cell span-3" use:reveal>
				<div class="cell-copy">
					<span class="ficon"><Palette size={17} /></span>
					<h3>Themes you’d actually show your board</h3>
					<p>
						Start from six curated presets, then dial in exact background, card, border and
						gradient colors with a live color picker. Every change previews instantly.
					</p>
				</div>
				<div class="swatch-row" aria-hidden="true">
					{#each THEMES as t (t.id)}
						<span style="background: linear-gradient(135deg, {t.accent}, {t.accent2});"></span>
					{/each}
				</div>
			</article>

			<article class="cell span-3" use:reveal={{ delay: 60 }}>
				<div class="cell-copy">
					<span class="ficon"><ChartLine size={17} /></span>
					<h3>Analytics without the enterprise upsell</h3>
					<p>
						See which links get clicked and when. Optional Google Analytics tie-in if you live
						in dashboards already.
					</p>
				</div>
				<div class="bars" aria-hidden="true">
					{#each [34, 52, 41, 68, 58, 84, 73, 96, 79, 88, 64, 92] as h, i (i)}
						<span style="height: {h}%"></span>
					{/each}
				</div>
			</article>

			<article class="cell span-2" use:reveal={{ delay: 40 }}>
				<div class="cell-copy">
					<span class="ficon"><QrCode size={17} /></span>
					<h3>QR codes for the physical world</h3>
					<p>Print it on a bulletin sheet, a program, a tombstone restoration flyer. Done.</p>
				</div>
				<div class="qr-tile"><QrGlyph seed={11} size={86} /></div>
			</article>

			<article class="cell span-2" use:reveal={{ delay: 100 }}>
				<div class="cell-copy">
					<span class="ficon"><Globe size={17} /></span>
					<h3>Your domain, not ours</h3>
					<p>links.yourorg.org with automatic HTTPS, or a clean linknexus.site/you to start.</p>
				</div>
				<div class="domain-pill">
					<Globe size={12} aria-hidden="true" />
					<strong>links.pgsny.org</strong><span class="ok">✓ secured</span>
				</div>
			</article>

			<article class="cell span-2" use:reveal={{ delay: 160 }}>
				<div class="cell-copy">
					<span class="ficon"><LayoutGrid size={17} /></span>
					<h3>List or grid, your call</h3>
					<p>Classic stacked cards, or a visual tile grid for image-heavy links.</p>
				</div>
				<div class="layouts" aria-hidden="true">
					<div class="layout-list"><i></i><i></i><i></i></div>
					<div class="layout-grid"><i></i><i></i><i></i><i></i></div>
				</div>
			</article>

			<article class="cell span-6 wide" use:reveal={{ delay: 80 }}>
				<div class="cell-copy">
					<span class="ficon"><Server size={17} /></span>
					<h3>Run it yourself — same product, your rules</h3>
					<p>
						One Node process, one MongoDB, one command. Deploy to a $5 VPS, Railway, or a
						server under your organization’s stairs.
					</p>
				</div>
				<pre class="term"><span class="prompt">you@org ~$</span> git clone https://github.com/willuhmjs/linknexus
<span class="prompt">you@org ~$</span> cd linknexus <span class="dim">&&</span> npm install <span class="dim">&&</span> npm run build
<span class="prompt">you@org ~$</span> node build
<span class="ok">✔ LinkNexus listening on http://localhost:3000</span></pre>
			</article>
		</div>
	</section>

	<!-- ============ THEME GALLERY ============ -->
	<section class="section" id="themes">
		<div class="section-head" use:reveal>
			<span class="eyebrow">Themes</span>
			<h2>Six starting points, infinite <em>you</em></h2>
			<p>Click any theme to preview it on a live profile page.</p>
		</div>

		<div class="strip">
			{#each THEMES as t, i (t.id)}
				<a
					href="/demo?theme={t.id}"
					class="strip-item"
					title="Preview the {t.name} theme"
					use:reveal={{ delay: i * 60 }}
				>
					<MiniProfile
						theme={t}
						initials={demo.initials}
						avatar={demo.avatar}
						name={demo.name}
						handle={demo.username}
						links={[
							{ title: 'Get started', highlight: true },
							{ title: 'Themes' }
						]}
					/>
					<span class="strip-label">
						{t.name}
						<ArrowRight size={12} aria-hidden="true" />
					</span>
				</a>
			{/each}
		</div>
	</section>

	<!-- ============ PRICING ============ -->
	<section class="section" id="pricing">
		<div class="section-head" use:reveal>
			<span class="eyebrow">Pricing</span>
			<h2>Simple enough for a board slide</h2>
			<p>Start free. Upgrade only when you want analytics, QR codes and your own domain.</p>
		</div>

		<div class="plans">
			<article class="plan" use:reveal>
				<h3>Free</h3>
				<div class="price">$0<span>/forever</span></div>
				<ul>
					<li><Check size={14} /> One link page, unlimited clicks</li>
					<li><Check size={14} /> Core themes & color picker</li>
					<li><Check size={14} /> List or grid layout</li>
					<li><Check size={14} /> yourname.linknexus.site</li>
					<li><Check size={14} /> Public view counter</li>
				</ul>
				<a class="plan-cta ghost-cta" href="/demo">Start free</a>
			</article>

			<article class="plan featured" use:reveal={{ delay: 80 }}>
				<span class="ribbon">Most popular</span>
				<h3>Pro</h3>
				<div class="price">$5<span>/month</span></div>
				<ul>
					<li><Check size={14} /> Everything in Free</li>
					<li><Check size={14} /> Click analytics & Google Analytics</li>
					<li><Check size={14} /> QR codes for print</li>
					<li><Check size={14} /> Custom domain + HTTPS</li>
					<li><Check size={14} /> All premium themes, custom gradients</li>
					<li><Check size={14} /> Removes “Built with LinkNexus”</li>
				</ul>
				<a class="plan-cta" href="/willuhmjs">See Pro in action <ArrowRight size={15} /></a>
			</article>
		</div>

		<p class="selfhost-note" use:reveal>
			<span class="ficon small"><Server size={14} /></span>
			Organization with IT staff? <strong>Self-hosting is free, forever.</strong> Same code, your
			server, your data.
		</p>
	</section>

	<!-- ============ FAQ ============ -->
	<section class="section" id="faq">
		<div class="section-head" use:reveal>
			<span class="eyebrow">FAQ</span>
			<h2>Questions your whole board will ask</h2>
		</div>

		<div class="faqs">
			{#each faqs as f, i (f.q)}
				<details use:reveal={{ delay: i * 50 }}>
					<summary>{f.q}</summary>
					<p>{f.a}</p>
				</details>
			{/each}
		</div>
	</section>

	<!-- ============ FINAL CTA ============ -->
	<section class="cta-band">
		<div class="cta-inner" use:reveal>
			<h2>Your next link deserves better than a URL shortener.</h2>
			<p>Two minutes from signup to a page you’re proud to paste anywhere.</p>
			<div class="cta-row">
				<a class="cta" href="/willuhmjs">See a live profile <ArrowRight size={16} /></a>
				<a class="ghost" href="https://github.com/willuhmjs/linknexus" rel="noopener noreferrer">
					Read the code
				</a>
			</div>
		</div>
	</section>

	<SiteFooter />
</div>

<style>
	.site {
		min-height: 100vh;
		background: #07080d;
		color: #eef1f8;
	}

	/* ---------- shared ---------- */
	.section {
		max-width: 72rem;
		margin: 0 auto;
		padding: 6rem 1.5rem 2rem;
	}

	.section-head {
		text-align: center;
		max-width: 42rem;
		margin: 0 auto 3rem;
	}
	.eyebrow {
		display: inline-block;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		background: linear-gradient(90deg, #818cf8, #22d3ee);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		margin-bottom: 0.9rem;
	}
	h2 {
		margin: 0;
		font-size: clamp(1.6rem, 3.4vw, 2.3rem);
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 1.15;
	}
	h2 em {
		font-style: normal;
		background: linear-gradient(90deg, #818cf8, #22d3ee);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.section-head p {
		color: #9aa3b8;
		font-size: 1rem;
		line-height: 1.6;
		margin: 0.9rem 0 0;
	}

	.cta,
	.ghost {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: none;
		border-radius: 12px;
		padding: 0.72rem 1.25rem;
		transition: transform 0.2s, box-shadow 0.2s, background 0.2s, border-color 0.2s, color 0.2s;
	}
	.cta {
		color: #fff;
		background: linear-gradient(120deg, #6366f1, #4f46e5 55%, #0ea5e9);
		box-shadow: 0 14px 34px -12px rgba(99, 102, 241, 0.85);
	}
	.cta:hover {
		transform: translateY(-2px);
		box-shadow: 0 20px 44px -12px rgba(99, 102, 241, 0.95);
	}
	.ghost {
		color: #c6cddd;
		border: 1px solid rgba(255, 255, 255, 0.12);
		background: rgba(255, 255, 255, 0.04);
	}
	.ghost:hover {
		color: #fff;
		border-color: rgba(255, 255, 255, 0.25);
	}

	/* ---------- hero ---------- */
	.hero {
		position: relative;
		overflow: clip;
		padding: 5.5rem 1.5rem 5rem;
	}
	.hero-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background:
			radial-gradient(56rem 34rem at 28% -10rem, rgba(99, 102, 241, 0.34), transparent 70%),
			radial-gradient(46rem 30rem at 85% -4rem, rgba(34, 211, 238, 0.18), transparent 70%),
			radial-gradient(60rem 40rem at 50% 120%, rgba(79, 70, 229, 0.14), transparent 70%);
	}
	.hero-grid-lines {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background-image: linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
		background-size: 44px 44px;
			mask-image: radial-gradient(60% 55% at 50% 0%, #000 30%, transparent 100%);
		-webkit-mask-image: radial-gradient(60% 55% at 50% 0%, #000 30%, transparent 100%);
	}

	.hero-inner {
		position: relative;
		max-width: 72rem;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: 3.5rem;
		align-items: center;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.78rem;
		font-weight: 600;
		color: #b7c0d6;
		border: 1px solid rgba(255, 255, 255, 0.12);
		background: rgba(255, 255, 255, 0.04);
		border-radius: 999px;
		padding: 0.42rem 0.85rem;
		backdrop-filter: blur(6px);
	}
	.badge svg {
		color: #818cf8;
	}

	h1 {
		margin: 1.3rem 0 0;
		font-size: clamp(2.5rem, 6vw, 4.1rem);
		font-weight: 750;
		letter-spacing: -0.035em;
		line-height: 1.04;
	}
	.grad {
		background: linear-gradient(95deg, #818cf8 0%, #22d3ee 90%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.lede {
		margin: 1.35rem 0 0;
		max-width: 30rem;
		color: #a6aec3;
		font-size: 1.06rem;
		line-height: 1.65;
	}

	.hero-cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem;
		margin-top: 2rem;
	}

	.try {
		margin-top: 1.6rem;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.45rem;
		font-size: 0.8rem;
		color: #6b7488;
	}
	.try a {
		color: #93a0f5;
		text-decoration: none;
		font-weight: 600;
		font-family: ui-monospace, 'SF Mono', Menlo, monospace;
		font-size: 0.78rem;
		border: 1px solid rgba(129, 140, 248, 0.28);
		background: rgba(99, 102, 241, 0.1);
		border-radius: 7px;
		padding: 0.22rem 0.5rem;
		transition: border-color 0.2s, color 0.2s, background 0.2s;
	}
	.try a:hover {
		color: #fff;
		border-color: rgba(129, 140, 248, 0.6);
		background: rgba(99, 102, 241, 0.22);
	}

	/* ---------- hero mocks ---------- */
	.mocks {
		position: relative;
		min-height: 480px;
	}

	.browser {
		max-width: 380px;
		margin-left: auto;
		border-radius: 16px;
		border: 1px solid rgba(255, 255, 255, 0.12);
		background: #0b1020;
		box-shadow: 0 40px 90px -30px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.03) inset;
		overflow: hidden;
	}
	.browser-bar {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.65rem 0.8rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.07);
		background: rgba(255, 255, 255, 0.03);
	}
	.d {
		width: 9px;
		height: 9px;
		border-radius: 50%;
	}
	.r1 { background: #ff5f57; }
	.r2 { background: #febc2e; }
	.r3 { background: #28c840; }
	.url {
		margin-left: 0.55rem;
		flex: 1;
		font-size: 0.68rem;
		font-family: ui-monospace, 'SF Mono', Menlo, monospace;
		color: #8f9cb8;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.07);
		border-radius: 6px;
		padding: 0.22rem 0.6rem;
	}

	.phone {
		position: absolute;
		right: -8px;
		bottom: -34px;
		width: 172px;
		border-radius: 26px;
		padding: 10px 8px 12px;
		border: 1px solid rgba(255, 255, 255, 0.16);
		background: linear-gradient(160deg, #171a2e, #0a0c16);
		box-shadow: 0 30px 60px -18px rgba(0, 0, 0, 0.85);
		animation: float 7s ease-in-out infinite;
	}
	.notch {
		width: 54px;
		height: 5px;
		border-radius: 99px;
		background: rgba(255, 255, 255, 0.16);
		margin: 2px auto 8px;
	}

	.chip {
		position: absolute;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.72rem;
		font-weight: 600;
		color: #dbe1ef;
		background: rgba(15, 17, 30, 0.85);
		border: 1px solid rgba(255, 255, 255, 0.12);
		border-radius: 999px;
		padding: 0.4rem 0.75rem;
		backdrop-filter: blur(8px);
		box-shadow: 0 14px 32px -12px rgba(0, 0, 0, 0.7);
	}
	.chip-a {
		top: -14px;
		left: -6px;
		color: #86efac;
		border-color: rgba(74, 222, 128, 0.3);
		animation: float 6s ease-in-out 1.2s infinite;
	}
	.chip-b {
		top: 58%;
		left: -30px;
		animation: float 8s ease-in-out 0.5s infinite;
	}
	.chip svg { color: #818cf8; }
	.chip-a svg { color: #4ade80; }

	@keyframes float {
		0%, 100% { transform: translateY(0); }
		50% { transform: translateY(-9px); }
	}

	/* ---------- bento ---------- */
	.bento {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 1rem;
	}
	.cell {
		grid-column: span 2;
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 1.2rem;
		padding: 1.5rem;
		border-radius: 18px;
		border: 1px solid rgba(255, 255, 255, 0.08);
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.015));
		overflow: hidden;
		transition: border-color 0.25s, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.cell:hover {
		border-color: rgba(129, 140, 248, 0.4);
		transform: translateY(-3px);
	}
	.span-3 { grid-column: span 3; }
	.span-6 { grid-column: span 6; }

	.ficon {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 10px;
		color: #a5b0ff;
		background: rgba(99, 102, 241, 0.14);
		border: 1px solid rgba(99, 102, 241, 0.3);
		margin-bottom: 0.75rem;
	}
	.ficon.small {
		display: inline-grid;
		width: 26px;
		height: 26px;
		border-radius: 8px;
		margin: 0;
		vertical-align: middle;
	}

	h3 {
		margin: 0;
		font-size: 1.02rem;
		font-weight: 650;
		letter-spacing: -0.015em;
	}
	.cell p {
		margin: 0.5rem 0 0;
		color: #9aa3b8;
		font-size: 0.87rem;
		line-height: 1.6;
	}

	.swatch-row {
		display: flex;
		gap: 0.5rem;
		margin-top: auto;
	}
	.swatch-row span {
		flex: 1;
		height: 34px;
		border-radius: 9px;
		border: 1px solid rgba(255, 255, 255, 0.14);
		transition: transform 0.2s;
	}
	.cell:hover .swatch-row span { transform: translateY(-2px); }
	.cell:hover .swatch-row span:nth-child(2n) { transform: translateY(2px); }

	.bars {
		display: flex;
		align-items: flex-end;
		gap: 6px;
		height: 74px;
		margin-top: auto;
	}
	.bars span {
		flex: 1;
		border-radius: 4px 4px 2px 2px;
		background: linear-gradient(180deg, #818cf8, rgba(99, 102, 241, 0.25));
		opacity: 0.85;
	}
	.bars span:nth-child(4n + 3) {
		background: linear-gradient(180deg, #22d3ee, rgba(34, 211, 238, 0.25));
	}

	.qr-tile {
		align-self: flex-end;
		margin-top: auto;
		background: #fff;
		border-radius: 12px;
		padding: 9px;
		color: #0b1020;
		box-shadow: 0 10px 26px -10px rgba(0, 0, 0, 0.6);
	}

	.domain-pill {
		margin-top: auto;
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.8rem;
		color: #c6cddd;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 999px;
		padding: 0.5rem 0.85rem;
	}
	.ok {
		color: #4ade80;
		font-size: 0.7rem;
		font-weight: 700;
	}

	.layouts {
		display: flex;
		gap: 0.9rem;
		margin-top: auto;
	}
	.layout-list,
	.layout-grid {
		flex: 1;
		border: 1px dashed rgba(255, 255, 255, 0.16);
		border-radius: 10px;
		padding: 8px;
		display: flex;
		flex-direction: column;
		gap: 5px;
	}
	.layout-grid {
		flex-direction: row;
		flex-wrap: wrap;
		align-content: center;
	}
	.layout-list i {
		height: 12px;
		border-radius: 4px;
		background: linear-gradient(90deg, rgba(129, 140, 248, 0.55), rgba(34, 211, 238, 0.4));
	}
	.layout-grid i {
		width: 45%;
		height: 18px;
		border-radius: 5px;
		background: rgba(129, 140, 248, 0.35);
	}

	.term {
		margin: auto 0 0;
		padding: 1rem 1.1rem;
		border-radius: 12px;
		background: rgba(3, 5, 10, 0.75);
		border: 1px solid rgba(255, 255, 255, 0.08);
		font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
		font-size: 0.78rem;
		line-height: 1.9;
		overflow-x: auto;
		color: #cbd3e4;
	}
	.term .prompt { color: #22d3ee; }
	.term .dim { color: #5b6478; }
	.term .ok { color: #4ade80; }
	.wide {
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		gap: 1.5rem;
		align-items: center;
	}
	.wide .ficon { margin-bottom: 0.75rem; }

	/* ---------- theme strip ---------- */
	.strip {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 1rem;
	}
	.strip-item {
		text-decoration: none;
		color: inherit;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		border-radius: 22px;
		padding: 10px;
		border: 1px solid rgba(255, 255, 255, 0.08);
		background: rgba(255, 255, 255, 0.025);
		transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, box-shadow 0.25s;
	}
	.strip-item:hover {
		transform: translateY(-5px);
		border-color: rgba(129, 140, 248, 0.45);
		box-shadow: 0 24px 50px -24px rgba(99, 102, 241, 0.5);
	}
	.strip-label {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		font-size: 0.78rem;
		font-weight: 600;
		color: #9aa3b8;
		transition: color 0.2s;
	}
	.strip-item:hover .strip-label { color: #fff; }

	/* ---------- pricing ---------- */
	.plans {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 24rem));
		justify-content: center;
		gap: 1.2rem;
		max-width: 52rem;
		margin: 0 auto;
	}
	.plan {
		position: relative;
		padding: 2rem 1.8rem;
		border-radius: 20px;
		border: 1px solid rgba(255, 255, 255, 0.09);
		background: rgba(255, 255, 255, 0.03);
		display: flex;
		flex-direction: column;
	}
	.plan.featured {
		border-color: rgba(129, 140, 248, 0.5);
		background: linear-gradient(180deg, rgba(99, 102, 241, 0.14), rgba(34, 211, 238, 0.05));
		box-shadow: 0 30px 70px -30px rgba(99, 102, 241, 0.55);
	}
	.ribbon {
		position: absolute;
		top: -11px;
		left: 50%;
		transform: translateX(-50%);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #fff;
		background: linear-gradient(90deg, #6366f1, #0ea5e9);
		border-radius: 999px;
		padding: 0.3rem 0.8rem;
	}
	.plan h3 {
		font-size: 0.95rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: #9aa3b8;
	}
	.price {
		margin: 0.7rem 0 1.4rem;
		font-size: 2.6rem;
		font-weight: 750;
		letter-spacing: -0.03em;
	}
	.price span {
		font-size: 0.95rem;
		font-weight: 500;
		color: #6b7488;
		margin-left: 0.3rem;
	}
	.plan ul {
		list-style: none;
		margin: 0 0 1.8rem;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		flex: 1;
	}
	.plan li {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.88rem;
		color: #b9c1d4;
	}
	.plan li svg { color: #34d399; flex: none; }
	.plan-cta {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		font-size: 0.9rem;
		font-weight: 600;
		text-decoration: none;
		border-radius: 12px;
		padding: 0.72rem 1.25rem;
		color: #fff;
		background: linear-gradient(120deg, #6366f1, #0ea5e9);
		box-shadow: 0 12px 30px -10px rgba(99, 102, 241, 0.7);
		transition: transform 0.2s;
	}
	.plan-cta:hover { transform: translateY(-2px); }
	.ghost-cta {
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.14);
		box-shadow: none;
	}

	.selfhost-note {
		text-align: center;
		max-width: 36rem;
		margin: 2.2rem auto 0;
		color: #9aa3b8;
		font-size: 0.88rem;
		line-height: 1.7;
	}
	.selfhost-note strong { color: #e6e9f2; }

	/* ---------- faq ---------- */
	.faqs {
		max-width: 44rem;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}
	.faqs details {
		border: 1px solid rgba(255, 255, 255, 0.08);
		background: rgba(255, 255, 255, 0.028);
		border-radius: 14px;
		padding: 1rem 1.2rem;
		transition: border-color 0.2s, background 0.2s;
	}
	.faqs details[open] {
		border-color: rgba(129, 140, 248, 0.45);
		background: rgba(99, 102, 241, 0.07);
	}
	.faqs summary {
		cursor: pointer;
		font-weight: 650;
		font-size: 0.95rem;
		list-style: none;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.faqs summary::-webkit-details-marker { display: none; }
	.faqs summary::after {
		content: '+';
		font-size: 1.2rem;
		font-weight: 400;
		color: #818cf8;
		transition: transform 0.25s;
	}
	.faqs details[open] summary::after { transform: rotate(45deg); }
	.faqs details p {
		margin: 0.7rem 0 0.2rem;
		color: #9aa3b8;
		font-size: 0.9rem;
		line-height: 1.65;
	}

	/* ---------- final cta ---------- */
	.cta-band {
		max-width: 72rem;
		margin: 5rem auto 0;
		padding: 0 1.5rem;
	}
	.cta-inner {
		text-align: center;
		position: relative;
		overflow: clip;
		border-radius: 26px;
		border: 1px solid rgba(129, 140, 248, 0.35);
		background:
			radial-gradient(40rem 18rem at 50% -6rem, rgba(99, 102, 241, 0.4), transparent 75%),
			linear-gradient(180deg, rgba(99, 102, 241, 0.1), rgba(7, 8, 13, 0.4));
		padding: 4rem 1.5rem;
	}
	.cta-inner h2 { max-width: 34rem; margin: 0 auto; }
	.cta-inner p {
		color: #a6aec3;
		margin: 1rem 0 2rem;
		font-size: 1rem;
	}
	.cta-row {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: 0.8rem;
	}

	/* ---------- responsive ---------- */
	@media (max-width: 1080px) {
		.strip { grid-template-columns: repeat(3, 1fr); }
	}
	@media (max-width: 960px) {
		.hero-inner { grid-template-columns: 1fr; gap: 4rem; }
		.copy { text-align: center; }
		.lede { margin-left: auto; margin-right: auto; }
		.hero-cta, .try { justify-content: center; }
		.mocks { max-width: 420px; margin: 0 auto; min-height: 460px; }
		.cell, .span-3 { grid-column: span 6; }
		.wide { grid-template-columns: 1fr; }
		.plans { grid-template-columns: 1fr; max-width: 26rem; }
	}
	@media (max-width: 640px) {
		.section { padding-top: 4.5rem; }
		.strip { grid-template-columns: repeat(2, 1fr); }
		.hero { padding-top: 4rem; }
		.chip-b { display: none; }
		.phone { width: 148px; right: -4px; bottom: -24px; }
		.cta-inner { padding: 3rem 1.2rem; }
	}

	@media (prefers-reduced-motion: reduce) {
		.phone, .chip-a, .chip-b { animation: none; }
		.cell:hover, .strip-item:hover, .cta:hover, .plan-cta:hover { transform: none; }
	}
</style>

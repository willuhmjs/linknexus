<script lang="ts">
	/**
	 * Decorative QR-style glyph used to illustrate the QR code feature.
	 * Deterministic pseudo-random modules + finder patterns; it does NOT
	 * encode a real payload (the product's real QR codes do).
	 */
	export let seed = 7;
	export let size = 108;

	const N = 21;
	// xorshift PRNG — stable output for a given seed, no dependency needed
	let s = seed * 99991 + 12345;
	const rand = () => {
		s ^= s << 13;
		s ^= s >>> 17;
		s ^= s << 5;
		return ((s >>> 0) % 1000) / 1000;
	};

	const inFinder = (x: number, y: number) =>
		(x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);

	const modules: { x: number; y: number }[] = [];
	for (let y = 0; y < N; y++) {
		for (let x = 0; x < N; x++) {
			if (inFinder(x, y)) continue;
			if (rand() < 0.46) modules.push({ x, y });
		}
	}

	const finder = (fx: number, fy: number) => `
		<rect x="${fx}" y="${fy}" width="7" height="7" rx="1.6" fill="currentColor" opacity="0.95"/>
		<rect x="${fx + 1}" y="${fy + 1}" width="5" height="5" rx="1.2" fill="#fff"/>
		<rect x="${fx + 2}" y="${fy + 2}" width="3" height="3" rx="0.8" fill="currentColor"/>`;
</script>

<svg
	width={size}
	height={size}
	viewBox={`0 0 ${N} ${N}`}
	role="img"
	aria-label="Illustrative QR code"
>
	{@html finder(0, 0) + finder(N - 8, 0) + finder(0, N - 8)}
	{#each modules as m (m.x + ':' + m.y)}
		<rect x={m.x} y={m.y} width="1" height="1" rx="0.3" fill="currentColor" opacity="0.9" />
	{/each}
</svg>

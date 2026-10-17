/**
 * Scroll-reveal action: fades/slides an element in the first time it enters
 * the viewport. Fully progressive — elements stay visible if JS never runs,
 * and the whole effect is skipped under prefers-reduced-motion.
 *
 * Usage: <section use:reveal={{ delay: 80 }}>
 */
export function reveal(node: HTMLElement, { delay = 0, y = 16 }: { delay?: number; y?: number } = {}) {
	const reduce =
		typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduce) return { destroy() {} };

	const done = () => {
		node.style.transition = `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
		node.style.opacity = '1';
		node.style.transform = 'none';
	};

	node.style.opacity = '0';
	node.style.transform = `translateY(${y}px)`;

	let observer: IntersectionObserver | null = null;
	if (typeof IntersectionObserver !== 'undefined') {
		observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						done();
						observer?.disconnect();
						observer = null;
						break;
					}
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
		);
		observer.observe(node);
	} else {
		done();
	}

	return {
		destroy() {
			observer?.disconnect();
		}
	};
}

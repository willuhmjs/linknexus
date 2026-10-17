/**
 * Theme presets.
 *
 * Each theme is a bundle of CSS custom properties consumed by the public
 * profile page (`/[user]`) and by the mini-card previews on the landing page.
 * In a database-backed deployment users pick individual colors in the admin
 * dashboard; these presets are the curated starting points (and power DEMO
 * mode, where they can be previewed live via `?theme=<id>`).
 */

export interface Theme {
	id: string;
	name: string;
	/** Page background (any CSS background value). */
	page: string;
	/** Card / button surface. */
	card: string;
	cardHover: string;
	border: string;
	text: string;
	muted: string;
	/** Two-stop accent gradient. */
	accent: string;
	accent2: string;
	/** Soft glow color (rgba) painted behind the card. */
	glow: string;
	dark: boolean;
}

export const THEMES: Theme[] = [
	{
		id: 'midnight',
		name: 'Midnight',
		page: 'radial-gradient(120% 90% at 50% -10%, #131a33 0%, #0b1020 55%, #080b16 100%)',
		card: 'rgba(255, 255, 255, 0.045)',
		cardHover: 'rgba(255, 255, 255, 0.09)',
		border: 'rgba(255, 255, 255, 0.1)',
		text: '#eef1f8',
		muted: '#8f9cb8',
		accent: '#6366f1',
		accent2: '#22d3ee',
		glow: 'rgba(99, 102, 241, 0.35)',
		dark: true
	},
	{
		id: 'aurora',
		name: 'Aurora',
		page: 'linear-gradient(160deg, #150a2b 0%, #0d1030 45%, #07211f 100%)',
		card: 'rgba(255, 255, 255, 0.06)',
		cardHover: 'rgba(255, 255, 255, 0.11)',
		border: 'rgba(216, 180, 254, 0.18)',
		text: '#f4eeff',
		muted: '#a89cc9',
		accent: '#a855f7',
		accent2: '#2dd4bf',
		glow: 'rgba(168, 85, 247, 0.38)',
		dark: true
	},
	{
		id: 'ember',
		name: 'Ember',
		page: 'radial-gradient(120% 100% at 50% 0%, #2b1016 0%, #1a0a12 55%, #12060e 100%)',
		card: 'rgba(255, 255, 255, 0.055)',
		cardHover: 'rgba(255, 255, 255, 0.1)',
		border: 'rgba(251, 146, 120, 0.16)',
		text: '#ffeee7',
		muted: '#c998a0',
		accent: '#f97316',
		accent2: '#ec4899',
		glow: 'rgba(249, 115, 22, 0.35)',
		dark: true
	},
	{
		id: 'forest',
		name: 'Forest',
		page: 'radial-gradient(120% 90% at 50% -10%, #0c2a20 0%, #08190f 55%, #050f0a 100%)',
		card: 'rgba(255, 255, 255, 0.05)',
		cardHover: 'rgba(255, 255, 255, 0.095)',
		border: 'rgba(163, 230, 53, 0.14)',
		text: '#e9f6ec',
		muted: '#8faf9d',
		accent: '#10b981',
		accent2: '#a3e635',
		glow: 'rgba(16, 185, 129, 0.32)',
		dark: true
	},
	{
		id: 'paper',
		name: 'Paper',
		page: 'linear-gradient(180deg, #faf8f3 0%, #f2eee5 100%)',
		card: '#ffffff',
		cardHover: '#fffdf8',
		border: '#e7e1d3',
		text: '#26221a',
		muted: '#847c6b',
		accent: '#b45309',
		accent2: '#d97706',
		glow: 'rgba(180, 83, 9, 0.16)',
		dark: false
	},
	{
		id: 'slate',
		name: 'Slate',
		page: 'linear-gradient(180deg, #f4f5f7 0%, #e9ebf0 100%)',
		card: '#ffffff',
		cardHover: '#fbfbfd',
		border: '#dfe2e9',
		text: '#15171c',
		muted: '#6d7380',
		accent: '#3730a3',
		accent2: '#4f46e5',
		glow: 'rgba(55, 48, 163, 0.14)',
		dark: false
	}
];

export const DEFAULT_THEME = THEMES[0];

export function themeById(id: string | null | undefined): Theme {
	return THEMES.find((t) => t.id === id) ?? DEFAULT_THEME;
}

/** CSS custom properties for a theme, ready to drop into a style attribute. */
export function themeVars(t: Theme): string {
	return [
		`--t-page: ${t.page}`,
		`--t-card: ${t.card}`,
		`--t-card-hover: ${t.cardHover}`,
		`--t-border: ${t.border}`,
		`--t-text: ${t.text}`,
		`--t-muted: ${t.muted}`,
		`--t-accent: ${t.accent}`,
		`--t-accent-2: ${t.accent2}`,
		`--t-glow: ${t.glow}`,
		`--t-dark: ${t.dark ? 1 : 0}`
	].join('; ');
}

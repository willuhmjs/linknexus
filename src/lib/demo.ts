/**
 * DEMO DATA — illustrative content only.
 *
 * This module is the entire "backend" of DEMO mode: the public profile pages
 * render from these fixtures so the project builds, runs and demos with zero
 * configuration. Every person, organization, URL and view count below is
 * invented or placeholder — nothing here is fetched from a database.
 *
 * The live database-backed app (`IUser` in `$lib/types`) is a different shape;
 * `[user]/+page.server.ts` serves these objects only when `DEMO` is true.
 */

export interface DemoLink {
	title: string;
	subtitle: string;
	url: string;
	/** key into the lucide icon map in ProfileCard.svelte */
	icon: string;
	/** render as the highlighted (accent gradient) card */
	highlight?: boolean;
}

export interface DemoSocial {
	name: string;
	url: string;
	/** key into the social icon map in ProfileCard.svelte */
	icon: string;
}

export interface DemoUser {
	__demo: true;
	username: string;
	name: string;
	bio: string;
	initials: string;
	/** two-stop CSS gradient for the avatar */
	avatar: string;
	theme: string;
	views: number;
	links: DemoLink[];
	socials: DemoSocial[];
}

export const DEMO_USERS: DemoUser[] = [
	{
		__demo: true,
		username: 'willuhmjs',
		name: 'William Faircloth',
		bio: 'Freelance web designer & developer. I help nonprofits and small organizations look big-league.',
		initials: 'WF',
		avatar: 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)',
		theme: 'midnight',
		views: 12847,
		links: [
			{
				title: 'Portfolio & case studies',
				subtitle: 'Selected client work, 2023 – 2026',
				url: '#',
				icon: 'briefcase',
				highlight: true
			},
			{
				title: 'Available for hire',
				subtitle: 'Booking projects for Q1',
				url: '#',
				icon: 'mail'
			},
			{
				title: 'Writing',
				subtitle: 'Notes on the web, CSS and small tools',
				url: '#',
				icon: 'pen'
			},
			{
				title: 'Open source',
				subtitle: 'linknexus and other experiments',
				url: 'https://github.com/willuhmjs/linknexus',
				icon: 'code'
			}
		],
		socials: [
			{ name: 'GitHub', url: 'https://github.com/willuhmjs', icon: 'github' },
			{ name: 'Twitter / X', url: '#', icon: 'x' },
			{ name: 'LinkedIn', url: '#', icon: 'linkedin' },
			{ name: 'Spotify', url: '#', icon: 'spotify' }
		]
	},
	{
		__demo: true,
		username: 'pgsny',
		name: 'Polish Genealogical Society of NY State',
		bio: 'Family history resources for Polish-American communities across New York State since 1925.',
		initials: 'PG',
		avatar: 'linear-gradient(135deg, #b91c1c 0%, #f59e0b 100%)',
		theme: 'paper',
		views: 4128,
		links: [
			{
				title: 'Become a member',
				subtitle: 'Support preservation of parish & civil records',
				url: '#',
				icon: 'heart',
				highlight: true
			},
			{
				title: 'Parish & cemetery records',
				subtitle: 'Browse our digitized collections',
				url: '#',
				icon: 'book'
			},
			{
				title: 'Upcoming events',
				subtitle: 'Meetings, workshops and genealogy days',
				url: '#',
				icon: 'calendar'
			},
			{
				title: 'Research library',
				subtitle: 'Buffalo, NY — open to members',
				url: '#',
				icon: 'archive'
			},
			{
				title: 'Donate',
				subtitle: 'Every gift funds another scanned volume',
				url: '#',
				icon: 'gift'
			}
		],
		socials: [
			{ name: 'Facebook', url: '#', icon: 'facebook' },
			{ name: 'YouTube', url: '#', icon: 'youtube' },
			{ name: 'Instagram', url: '#', icon: 'instagram' }
		]
	},
	{
		__demo: true,
		username: 'demo',
		name: 'LinkNexus Demo',
		bio: 'This is a live demo profile. Every card below is placeholder content rendered from demo data.',
		initials: 'LN',
		avatar: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
		theme: 'aurora',
		views: 903,
		links: [
			{
				title: 'Create your own page',
				subtitle: 'Takes about two minutes',
				url: '#',
				icon: 'sparkles',
				highlight: true
			},
			{
				title: 'Browse themes',
				subtitle: 'Six curated starting points',
				url: '/#themes',
				icon: 'palette'
			},
			{
				title: 'Read the FAQ',
				subtitle: 'Pricing, hosting, domains',
				url: '/#faq',
				icon: 'help'
			}
		],
		socials: [
			{ name: 'GitHub', url: 'https://github.com/willuhmjs/linknexus', icon: 'github' },
			{ name: 'Twitter / X', url: '#', icon: 'twitter' }
		]
	}
];

export function getDemoUser(username: string): DemoUser | undefined {
	return DEMO_USERS.find((u) => u.username === username.toLowerCase());
}

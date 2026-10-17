import type { PageServerLoad } from './$types';
import { error, redirect } from '@sveltejs/kit';
import { SAAS, DEMO } from '$config';
import { getUserFromUsername } from '$lib/auth';
import { getDemoUser } from '$lib/demo';

export const load = (async ({ params, url }) => {
	// DEMO mode: serve clearly-marked in-repo fixtures, themed via ?theme=<id>.
	if (DEMO) {
		const user = getDemoUser(params.user);
		if (!user) {
			throw error(
				404,
				`No demo profile at /${params.user} — try /demo, /willuhmjs or /pgsny.`
			);
		}
		return { demoUser: user, themeId: url.searchParams.get('theme') ?? user.theme };
	}

	if (!SAAS) throw redirect(303, `/`);
	const user = await getUserFromUsername(params.user, { password: 0 });
	if (!user) throw redirect(303, `/`);
	return {
		user: JSON.parse(JSON.stringify(user))
	};
}) satisfies PageServerLoad;

import { checkAuth } from '$lib/auth';
import { connect } from '$lib/mongo';
import { DEMO } from '$config';
import { redirect, type Handle, error } from '@sveltejs/kit';

// In DEMO mode nothing touches the database, so skip the connection entirely.
if (!DEMO) await connect();

const requestCounter = new Map();
const maxReqs = 10000;

setInterval(() => {
	requestCounter.clear();
}, 60 * 1000);

export const handle: Handle = async ({ event, resolve }) => {
	const request = event.request;

	// todo make this better
	const ip =
		request.headers.get('cf-connecting-ip') ||
		request.headers.get('x-real-ip') ||
		request.headers.get('x-forwarded-for') ||
		event.getClientAddress();
	if (!ip) {
		throw error(400, 'Invalid request. IP address is missing.');
	}

	const count = requestCounter.set(ip, (requestCounter.get(ip) || 0) + 1).get(ip);
	if (count > maxReqs) {
		throw error(429, 'Too many requests.');
	}

	// The dashboard and auth flows require a database; in DEMO mode the
	// public surfaces (landing page + demo profiles) are the product.
	if (DEMO && (event.url.pathname.startsWith('/admin') || event.url.pathname.startsWith('/auth'))) {
		throw redirect(303, '/');
	}

	if (event.url.pathname.startsWith('/admin')) {
		const user = await checkAuth(event.cookies);
		if (!user) {
			event.cookies.delete('session');
			throw redirect(303, '/auth');
		}
		event.locals.user = user;
	}

	return await resolve(event);
};

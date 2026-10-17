/**
 * Tiny HS256 JWT helper — replaces `jsonwebtoken` (its transitive
 * `buffer-equal-constant-time` dependency relies on the removed
 * `SlowBuffer` API and no longer loads on modern Node).
 *
 * Supports exactly what this app needs: sign/verify `{ username }`
 * payloads with an expiry. Not a general-purpose JWT library.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

const b64url = (input: Buffer | string): string =>
	Buffer.from(input).toString('base64url');

const HEADER = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));

const hmac = (data: string, key: string): string =>
	createHmac('sha256', key).update(data).digest('base64url');

export function sign(payload: Record<string, unknown>, key: string, ttlSeconds = 7 * 24 * 60 * 60): string {
	const body = b64url(
		JSON.stringify({ ...payload, iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + ttlSeconds })
	);
	const data = `${HEADER}.${body}`;
	return `${data}.${hmac(data, key)}`;
}

export function verify<T = Record<string, unknown>>(token: string, key: string): T {
	const [header, body, signature] = token.split('.');
	if (!header || !body || !signature) throw new Error('malformed token');

	const expected = hmac(`${header}.${body}`, key);
	if (
		signature.length !== expected.length ||
		!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
	) {
		throw new Error('invalid signature');
	}

	const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
	if (typeof payload.exp === 'number' && payload.exp * 1000 < Date.now()) {
		throw new Error('token expired');
	}
	return payload as T;
}

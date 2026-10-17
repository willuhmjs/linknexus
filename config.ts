// edit this file to change the default values for the server
// import variables as needed
//
// Environment is read dynamically so the project builds and runs with ZERO
// configuration in DEMO mode (everything renders from in-repo demo data).
// Provide MONGO_URL + JWT_KEY for a full deployment backed by MongoDB.
import { env } from '$env/dynamic/private';

export const MONGO_URL: string = env.MONGO_URL ?? '';
export const JWT_KEY: string = env.JWT_KEY ?? 'linknexus-dev-only-key';
export const SAAS: boolean = (env.SAAS_RAW ?? 'true') !== 'false';

/**
 * When true the app runs entirely from in-repo demo data: no database, no auth.
 * Defaults to true whenever MONGO_URL is unset; force with DEMO_RAW=true|false.
 */
export const DEMO: boolean = MONGO_URL === '' || (env.DEMO_RAW ?? 'auto') === 'true';

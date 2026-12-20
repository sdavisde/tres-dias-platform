/**
 * Browser errors thrown by scripts a browser injects into every page, not by
 * our code. Brave for iOS (built on Firefox for iOS) injects reader-mode and
 * YouTube helpers under `window.__firefox__`; when they run before their
 * setup they throw e.g. "undefined is not an object (evaluating
 * 'window.__firefox__.reader')" or "Can't find variable: __firefox__".
 *
 * Keep each pattern specific to one injected script. Safari/WebKit errors in
 * general must still reach Sentry.
 */
export const injectedScriptErrors: RegExp[] = [/__firefox__/]

/**
 * Options shared by the client, server and edge `Sentry.init` calls.
 *
 * Only production builds report, so local `yarn dev` errors stay out of the
 * project. Vercel exposes its environment ('production' | 'preview') to the
 * browser as NEXT_PUBLIC_VERCEL_ENV, which keeps preview and production
 * events separate.
 *
 * CI sets NEXT_PUBLIC_SENTRY_ENABLED=false so a production build made under
 * test does not report. The NEXT_PUBLIC_ prefix means it is inlined into the
 * browser bundle too, not just read on the server. Vercel never sets it.
 */
export const sentryOptions = {
  dsn: 'https://5675e62079634277450530edbdb25073@o4512153973424128.ingest.us.sentry.io/4512153984892928',
  enabled:
    process.env.NODE_ENV === 'production' &&
    process.env.NEXT_PUBLIC_SENTRY_ENABLED !== 'false',
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? 'local',
  tracesSampleRate: 0.4,
  dataCollection: {
    // To disable sending user data and HTTP bodies, uncomment the lines below. For more info visit:
    // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#dataCollection
    // userInfo: false,
    // httpBodies: [],
  },
}

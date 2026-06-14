# Stripe API Reminder

Created: 2026-06-14
Last edited: 2026-06-14

A tiny, locally-loaded Chrome extension (Manifest V3, no third-party telemetry). It
pops a blocking native alert when you open the Stripe dashboard **settings** pages,
reminding you that configuration must happen via the API — the web UI is a no-op for
our setup.

## Files

- `manifest.json` — injects the script on every `dashboard.stripe.com` page.
- `content.js` — checks the URL and shows the blocking `alert()` reminder whenever you
  are on a settings page, including after in-app (single-page-app) navigation.

## Load it (one time)

1. Open Chrome and go to `chrome://extensions/`.
2. Toggle **Developer mode** on (top right).
3. Click **Load unpacked** (top left).
4. Select this folder (`stripe-dashboard-warning-plugin`).

After any edit to these files, return to `chrome://extensions/` and click the reload
icon on the extension card.

## Test it

Either of these works:

- Open a settings URL directly / in a new tab / reload it, e.g.
  `https://dashboard.stripe.com/acct_1Ps6lODkmfMm7g6y/settings` or
  `https://dashboard.stripe.com/acct_1Ps6lODkmfMm7g6y/test/settings`.
- From anywhere in the dashboard, click into **Settings** (in-app navigation).

The alert fires within ~0.5s of landing on a settings page.

## How it detects settings pages

The script is injected on all `dashboard.stripe.com` pages and polls `location.pathname`
twice a second. When the path ends in (or sits under) a `settings` segment, it shows the
blocking alert once per view. This catches both direct loads and the dashboard's
single-page-app navigation, where the page never fully reloads.

Trade-off: the content script now runs on every dashboard page rather than only settings
URLs. That is required to detect in-app navigation into Settings. The script does nothing
on non-settings pages beyond the lightweight URL check.

## License

MIT — see [LICENSE](LICENSE).

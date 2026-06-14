// Stripe API Reminder
// Runs on every dashboard.stripe.com page. Fires a blocking reminder whenever the
// current URL is a *settings* page — on initial load AND on in-app navigation, since
// the Stripe dashboard is a single-page app that swaps views without reloading.
//
// We poll location.pathname instead of patching history.pushState because content
// scripts run in an isolated world: a pushState patch here would NOT see the page's
// own navigation calls. Polling the real URL is simple and catches every routing style.
//
// Matches e.g.:
//   /acct_1Ps6lODkmfMm7g6y/settings
//   /acct_1Ps6lODkmfMm7g6y/test/settings
//   /settings/branding  (any path ending in or under a "settings" segment)

const SETTINGS_RE = /\/settings(?:\/|$)/;
const MESSAGE = "STOP: Configure Stripe via the API. The Web UI dashboard is a no-op here.";

let lastWarnedPath = null;

function check() {
  const path = location.pathname;
  if (SETTINGS_RE.test(path)) {
    if (path !== lastWarnedPath) {
      lastWarnedPath = path;       // warn once per settings view
      alert(MESSAGE);
    }
  } else {
    lastWarnedPath = null;         // reset so returning to settings warns again
  }
}

check();
setInterval(check, 500);

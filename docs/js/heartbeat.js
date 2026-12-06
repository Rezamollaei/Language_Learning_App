// Activity heartbeat: tells the database "this tab is open" so the admin dashboard can show live users.
// About once a minute while the tab is visible and focused, right away when the screen changes (at most every
// 10 s), and once when the tab is hidden or closed. Each beat updates one row per tab (supabase/activity.sql).
//
// What is sent: a random id for this tab, the screen's name ("Patente · practice"), the device type
// (windows / mac / ios / android / linux / other) and the course track. Logged-in tabs are linked to the
// account by the database; guests stay anonymous, and their tab id is forgotten when the tab closes.

import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";
import { accountsEnabled, accessToken, currentUser } from "./store.js";

const EVERY = 60_000;
const MIN_GAP = 10_000;
const KEY = "lingora-tab-session";

let page = "";
let getTrack = () => null;
let started = false;
let stopped = false; // the database function isn't installed (yet): stop trying until the next page load
let lastSent = 0;
let sentPage = null;
let fallbackId = null;
let pageTimer = null;

export function devicePlatform(ua = navigator.userAgent, touch = navigator.maxTouchPoints || 0) {
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touch > 1)) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/Windows/.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/.test(ua)) return "mac";
  if (/Linux|CrOS/.test(ua)) return "linux";
  return "other";
}

// One id per tab and person: logging in or out starts a new one, so a session never mixes two people.
function sessionId() {
  const who = currentUser()?.id || "guest";
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (saved?.who === who && saved.id) return saved.id;
    const id = crypto.randomUUID();
    sessionStorage.setItem(KEY, JSON.stringify({ id, who }));
    return id;
  } catch {
    return (fallbackId ||= crypto.randomUUID());
  }
}

const watching = () => document.visibilityState === "visible" && document.hasFocus();

async function send(left = false) {
  if (stopped || !started) return;
  lastSent = Date.now();
  sentPage = page;
  try {
    const token = (await accessToken().catch(() => null)) || SUPABASE_ANON_KEY;
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/heartbeat`, {
      method: "POST",
      keepalive: true, // still sent while the tab is closing
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_session: sessionId(), p_page: page || null, p_platform: devicePlatform(), p_track: getTrack() || null, p_left: left })
    });
    if (r.status === 404) stopped = true;
  } catch { /* offline: the next beat tries again */ }
}

// Starts the heartbeat once. `track` returns the learner's current course ("lang" / "patente") or null.
export function startHeartbeat({ track } = {}) {
  if (started || !accountsEnabled() || !window.crypto?.randomUUID) return;
  started = true;
  if (track) getTrack = track;
  setInterval(() => watching() && send(), EVERY);
  const back = () => watching() && Date.now() - lastSent > MIN_GAP && send();
  addEventListener("focus", back);
  document.addEventListener("visibilitychange", () => (document.visibilityState === "hidden" ? send(true) : back()));
  addEventListener("pagehide", () => send(true));
  setTimeout(() => watching() && send(), 0); // after the first screen has named itself
}

// The name of the screen now showing, e.g. "Language · learn". Sent within 10 s when it changes.
export function setPage(label) {
  page = label;
  if (!started || pageTimer || !lastSent) return; // before the first beat: that beat carries it
  const wait = Math.max(0, MIN_GAP - (Date.now() - lastSent));
  pageTimer = setTimeout(() => { pageTimer = null; if (watching() && page !== sentPage) send(); }, wait);
}

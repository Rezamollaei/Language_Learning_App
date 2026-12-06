// Accounts and saved data.
// With Supabase configured: real sign-up / log-in, one private "profiles" row per user.
// Without it (or as a guest): everything is kept in this browser's localStorage.
//
// Safety rules, so an account is never wiped by mistake:
// - Nothing is written to the account until it has been read successfully on this device.
// - Before each save the account is read again; progress saved from another device is merged, not overwritten.
// - On log-in, guest progress from this browser is merged into the account (never another account's progress).

import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";
import { mergePatente } from "./patente/progress.js";

const LOCAL_KEY = "lingora-data-v2";
let supabase = null;
let user = null;
let saveTimer = null;
let pending = null;
let remoteReady = false; // true once this account's data was read successfully
let syncedAt = 0; // time of the account version we last read or wrote
let problemHandler = null;

export const accountsEnabled = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
export const currentUser = () => user;
// The login token, so our own server functions (api/support.js) can check who is writing.
export async function accessToken() {
  if (!supabase || !user) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}
// The app can show a message when saving to the account fails.
export const onSaveProblem = (fn) => (problemHandler = fn);

export function emptyData() {
  return {
    profile: { name: "", native: null, target: null, answers: {}, createdAt: new Date().toISOString() },
    track: null, // "lang" or "patente": which course opens after log-in
    courses: {}, // per language: { level, startLevel, startUnit, placementDone, completed: {lessonId: true}, mistakes: {wordKey: n}, xp }
    patente: null, // Italian driving licence course (see patente/progress.js)
    xp: 0,
    streak: 0,
    lastDay: null,
    todayXp: 0,
    todayDate: null
  };
}

function readLocal() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_KEY));
    return raw ? { ...emptyData(), ...raw } : null;
  } catch {
    return null;
  }
}
function writeLocal(data) {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ }
}
export const localData = readLocal;

const time = (s) => (s ? Date.parse(s) || 0 : 0);
const hasProgress = (d) => Boolean(d && (d.profile?.target || Object.keys(d.courses || {}).length || d.patente));

// Combine two copies of a learner's data. Settings come from `main`; progress from both is kept.
export function mergeData(main, other) {
  if (!other) return main;
  if (!main) return other;
  const pick = (x, y) => (x === null || x === undefined || x === "" ? y : x);
  const profile = { ...other.profile };
  for (const [k, v] of Object.entries(main.profile || {})) profile[k] = pick(v, profile[k]);
  profile.answers = { ...(other.profile?.answers || {}), ...(main.profile?.answers || {}) };
  // The most recently changed photo wins (an empty photo means it was removed).
  const newerPhoto = (main.profile?.avatarAt || 0) >= (other.profile?.avatarAt || 0) ? main.profile : other.profile;
  profile.avatar = newerPhoto?.avatar || "";
  profile.avatarAt = newerPhoto?.avatarAt || 0;

  const courses = {};
  for (const code of new Set([...Object.keys(other.courses || {}), ...Object.keys(main.courses || {})])) {
    const a = main.courses?.[code], b = other.courses?.[code];
    if (!a || !b) { courses[code] = a || b; continue; }
    const base = a.placementDone || !b.placementDone ? a : b; // keep the level that came from a finished placement test
    courses[code] = {
      ...b, ...a,
      level: base.level, startLevel: base.startLevel, startUnit: base.startUnit,
      placementDone: Boolean(a.placementDone || b.placementDone),
      completed: { ...(b.completed || {}), ...(a.completed || {}) },
      mistakes: { ...(b.mistakes || {}), ...(a.mistakes || {}) },
      xp: Math.max(a.xp || 0, b.xp || 0)
    };
  }

  const newerDay = (main.lastDay || "") >= (other.lastDay || "") ? main : other;
  const sameDay = main.todayDate && main.todayDate === other.todayDate;
  const newerToday = (main.todayDate || "") >= (other.todayDate || "") ? main : other;
  return {
    ...other, ...main, profile, courses,
    track: main.track || other.track || null,
    patente: mergePatente(main.patente, other.patente),
    xp: Math.max(main.xp || 0, other.xp || 0),
    streak: newerDay.streak || 0, lastDay: newerDay.lastDay || null,
    todayDate: newerToday.todayDate || null,
    todayXp: sameDay ? Math.max(main.todayXp || 0, other.todayXp || 0) : newerToday.todayXp || 0
  };
}

export async function initStore() {
  if (!accountsEnabled()) return;
  try {
    const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { data } = await supabase.auth.getSession();
    user = data.session?.user ?? null;
  } catch (err) {
    console.error("Could not connect to Supabase", err);
    supabase = null;
  }
  // Try to send the last changes before the page closes.
  const flush = () => { if (pending) { clearTimeout(saveTimer); saveNow(pending); } };
  addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());
}

// An admin opened this account from the dashboard: the address carries a one-time sign-in token (#imp=...).
// Use it to log in as this learner, then wipe it from the address bar. Returns true when it signed in this way.
// The token is single-use; if anything is off we just ignore it and the normal login continues.
export async function consumeImpersonation() {
  const m = location.hash.match(/(?:^|[#&])imp=([^&]+)/);
  if (!m) return false;
  const token_hash = decodeURIComponent(m[1]);
  // Remove it from the URL at once, before it can be bookmarked, logged or re-run.
  history.replaceState(null, "", location.pathname + location.search);
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!supabase || (location.protocol !== "https:" && !local)) return false;
  try {
    const { data, error } = await supabase.auth.verifyOtp({ token_hash, type: "magiclink" });
    if (error || !data?.session) { console.error("Admin sign-in link failed", error?.message); return false; }
    user = data.session.user;
    return true;
  } catch (err) {
    console.error("Admin sign-in link failed", err?.message);
    return false;
  }
}

async function readRemote() {
  const { data: row, error } = await supabase.from("profiles").select("data, updated_at").eq("id", user.id).maybeSingle();
  if (error) throw error;
  const data = row?.data && Object.keys(row.data).length ? { ...emptyData(), ...row.data } : null;
  return { data, at: time(row?.updated_at) };
}

// Load this user's data: from the account when logged in, otherwise from the browser.
// Throws if the account can't be read, so the caller never starts over by mistake.
export async function loadData() {
  const local = readLocal();
  remoteReady = false;
  if (!supabase || !user) return local;
  const remote = await readRemote();
  remoteReady = true;
  syncedAt = remote.at;
  // Progress in this browser that belongs to this account or to a guest is merged in; another account's is dropped.
  const mine = local && (!local.owner || local.owner === user.id) ? local : null;
  const result = remote.data ? mergeData(remote.data, mine) : mine;
  if (!result) { localStorage.removeItem(LOCAL_KEY); return null; }
  result.owner = user.id;
  writeLocal(result);
  if (!remote.data || (hasProgress(mine) && mine !== result)) await saveNow(result);
  return result;
}

export function saveData(data) {
  if (user) data.owner = user.id;
  writeLocal(data);
  if (!supabase || !user || !remoteReady) return;
  pending = data;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => saveNow(data), 600);
}

async function saveNow(data) {
  if (!supabase || !user || !remoteReady) return;
  pending = null;
  try {
    // Another device may have saved since we last read: keep its progress too.
    const remote = await readRemote();
    let toSave = data;
    if (remote.data && remote.at > syncedAt) {
      toSave = mergeData(data, remote.data);
      Object.assign(data, toSave);
      writeLocal(data);
    }
    const stamp = new Date().toISOString();
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      display_name: toSave.profile?.name || null,
      data: toSave,
      updated_at: stamp
    });
    if (error) throw error;
    syncedAt = time(stamp);
  } catch (err) {
    console.error("Saving failed", err);
    pending = data;
    problemHandler?.(err);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => pending && saveNow(pending), 15000); // try again later
  }
}

export async function signUp(email, password, name) {
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: location.origin + location.pathname } });
  if (error) throw error;
  user = data.session?.user ?? null;
  // A brand-new account is empty, so it is safe to save to it straight away.
  if (user) { remoteReady = true; syncedAt = 0; }
  return { needsConfirmation: !data.session };
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  user = data.user;
  remoteReady = false; // loadData() must read the account first
}

// Email confirmation with a code: Supabase's "Confirm signup" email shows {{ .Token }} (a 6-digit code).
// A new code for an account whose email isn't confirmed yet (the old one may be lost or expired).
export async function resendConfirmation(email) {
  const { error } = await supabase.auth.resend({ type: "signup", email, options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw error;
}

// Confirms the account with the code from the email and logs the learner in.
// A just-confirmed account has never been used, so loadData() only has to merge this browser's progress into it.
export async function verifySignupCode(email, code) {
  const { data, error } = await supabase.auth.verifyOtp({ email, token: code, type: "signup" });
  if (error) throw error;
  user = data.session?.user ?? data.user ?? null;
  remoteReady = false; // loadData() reads the account first
}

export async function resetPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  if (error) throw error;
}

// Supabase sends a confirmation link; the email changes once it is clicked.
export async function changeEmail(email) {
  const { error } = await supabase.auth.updateUser({ email }, { emailRedirectTo: location.origin + location.pathname });
  if (error) throw error;
}

export async function changePassword(password) {
  const { data, error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
  user = data.user ?? user;
}

// True when the saved login is expired or invalid (logging in again fixes it; retrying doesn't).
export const isAuthError = (err) =>
  err?.status === 401 || err?.code === "PGRST301" || err?.code === "PGRST303" || /jwt|token/i.test(err?.message || "");

export async function signOut() {
  if (pending && remoteReady) await saveNow(pending);
  pending = null;
  if (supabase) await supabase.auth.signOut({ scope: "local" }).catch(() => {});
  // Also drop a broken saved login that signOut() may leave behind.
  for (const k of Object.keys(localStorage)) if (/^sb-.*-auth-token/.test(k)) localStorage.removeItem(k);
  user = null;
  remoteReady = false;
  localStorage.removeItem(LOCAL_KEY);
}

// Close this user's account (supabase/schema.sql: delete_my_account): the server marks the row
// deleted (keeping it for the admin) and blocks any further sign-in. Pending saves are dropped
// first, so nothing is written back afterwards.
export async function deleteAccount() {
  if (!supabase || !user) throw new Error("not logged in");
  clearTimeout(saveTimer);
  const unsaved = pending;
  pending = null;
  const { error } = await supabase.rpc("delete_my_account");
  if (error) { pending = unsaved; throw error; }
  // The account is now blocked, so refreshing it or signing out server-side would only fail.
  // Forget it in this browser instead: stop refreshing it and remove the saved login.
  supabase.auth.stopAutoRefresh?.();
  for (const k of Object.keys(localStorage)) if (/^sb-.*-auth-token/.test(k)) localStorage.removeItem(k);
  user = null;
  remoteReady = false;
  localStorage.removeItem(LOCAL_KEY);
}

export function clearLocal() {
  localStorage.removeItem(LOCAL_KEY);
}

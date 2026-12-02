// Accounts and saved data.
// With Supabase configured: real sign-up / log-in, one private "profiles" row per user.
// Without it (or as a guest): everything is kept in this browser's localStorage.

import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const LOCAL_KEY = "lingora-data-v2";
let supabase = null;
let user = null;
let saveTimer = null;

export const accountsEnabled = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
export const currentUser = () => user;

export function emptyData() {
  return {
    profile: { name: "", native: null, target: null, answers: {}, createdAt: new Date().toISOString() },
    courses: {}, // per language: { level, startUnit, placementDone, completed: {lessonId: true}, mistakes: {wordKey: n} }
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
}

// Load this user's data: from the database when logged in, otherwise from the browser.
export async function loadData() {
  const local = readLocal();
  if (!supabase || !user) return local;
  const { data, error } = await supabase.from("profiles").select("data").eq("id", user.id).maybeSingle();
  if (error) {
    console.error(error);
    return local;
  }
  if (data?.data && Object.keys(data.data).length) return { ...emptyData(), ...data.data };
  // First login: move the guest progress from this browser into the account.
  if (local) await saveNow(local);
  return local;
}

export function saveData(data) {
  writeLocal(data);
  if (!supabase || !user) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => saveNow(data), 600);
}

async function saveNow(data) {
  if (!supabase || !user) return;
  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    display_name: data.profile?.name || null,
    data,
    updated_at: new Date().toISOString()
  });
  if (error) console.error("Saving failed", error);
}

export async function signUp(email, password, name) {
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
  if (error) throw error;
  user = data.session?.user ?? null;
  return { needsConfirmation: !data.session };
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  user = data.user;
}

export async function resetPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  if (error) throw error;
}

export async function signOut() {
  if (supabase) await supabase.auth.signOut();
  user = null;
  localStorage.removeItem(LOCAL_KEY);
}

export function clearLocal() {
  localStorage.removeItem(LOCAL_KEY);
}

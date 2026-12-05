// Sign-up order for new learners (no page or DOM code here, so it can be tested):
//   step 1 "account": create the account (name, email, password)
//   step 2 "track":   choose what to study (language course or Patente B), saved as data.track
//   step 3 "course":  that course's own questions (languages and level, or Patente settings)
// Nothing extra is saved for the step: it is worked out from the saved data, so leaving half-way
// and logging in again carries on where the learner stopped, and older saved data needs no changes.

export const SETUP_STEPS = 3;
export const STAGE_STEP = { account: 1, track: 2, course: 3 };

// Has this learner finished setting up a course?
export const langReady = (data) => Boolean(data?.profile?.target && data.courses?.[data.profile.target]?.placementDone);
export const patenteReady = (data) => Boolean(data?.patente);

// Where the learner is: "account", "track", "course" or "done" (open the course).
// accounts: false when the site runs without Supabase (everything stays in this browser, no step 1).
export function onboardingStage(data, { accounts = true, user = null } = {}) {
  if (accounts && !user) return "account";
  if (data?.track === "patente") return patenteReady(data) ? "done" : "course";
  if (data?.track === "lang") return langReady(data) ? "done" : "course";
  return "track";
}

// Form checks. Each returns the key of an interface text describing the problem, or null.
export const MIN_PASSWORD = 8;
export function emailProblem(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim()) ? null : "ob_badEmail";
}
export function passwordProblem(password) {
  const p = String(password || "");
  return p.length >= MIN_PASSWORD && /\p{L}/u.test(p) && /\d/.test(p) ? null : "ob_weakPassword";
}
export function confirmProblem(password, confirm) {
  return password === confirm ? null : "ob_mismatch";
}
export const nameProblem = (name) => (String(name || "").trim() ? null : "ob_needName");

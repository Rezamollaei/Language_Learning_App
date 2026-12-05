import { test } from "node:test";
import assert from "node:assert/strict";
import { onboardingStage, emailProblem, passwordProblem, confirmProblem, nameProblem } from "../docs/js/onboarding.js";

const user = { id: "u1" };
const base = () => ({ profile: { name: "Ana", native: null, target: null, answers: {} }, track: null, courses: {}, patente: null });

test("stage: no account yet → step 1", () => {
  assert.equal(onboardingStage(base(), { accounts: true, user: null }), "account");
  assert.equal(onboardingStage(null, { accounts: true, user: null }), "account");
});

test("stage: account but no track → step 2 (also for older saved data and empty accounts)", () => {
  assert.equal(onboardingStage(base(), { user }), "track");
  assert.equal(onboardingStage(null, { user }), "track");
  assert.equal(onboardingStage({ profile: {} }, { user }), "track");
});

test("stage: track chosen but course not set up → step 3", () => {
  const d = { ...base(), track: "lang", profile: { ...base().profile, native: "fa", target: "en" }, courses: { en: { placementDone: false } } };
  assert.equal(onboardingStage(d, { user }), "course");
  assert.equal(onboardingStage({ ...base(), track: "patente" }, { user }), "course");
});

test("stage: course set up → done (existing learners go straight to their course)", () => {
  const d = { ...base(), track: "lang", profile: { ...base().profile, native: "fa", target: "en" }, courses: { en: { placementDone: true } } };
  assert.equal(onboardingStage(d, { user }), "done");
  assert.equal(onboardingStage({ ...base(), track: "patente", patente: { settings: {} } }, { user }), "done");
});

test("stage: without accounts (no Supabase) step 1 is skipped", () => {
  assert.equal(onboardingStage(base(), { accounts: false }), "track");
});

test("form checks", () => {
  assert.equal(emailProblem("ana@example.com"), null);
  for (const bad of ["", "ana", "ana@", "ana@example", "a b@example.com"]) assert.equal(emailProblem(bad), "ob_badEmail", bad);
  assert.equal(passwordProblem("abcdefg1"), null);
  assert.equal(passwordProblem("رمزعبور12"), null);
  for (const bad of ["", "abc1", "abcdefgh", "12345678"]) assert.equal(passwordProblem(bad), "ob_weakPassword", bad);
  assert.equal(confirmProblem("abcdefg1", "abcdefg1"), null);
  assert.equal(confirmProblem("abcdefg1", "abcdefg2"), "ob_mismatch");
  assert.equal(nameProblem("  "), "ob_needName");
  assert.equal(nameProblem("Ana"), null);
});

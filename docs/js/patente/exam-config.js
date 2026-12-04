// Rules of the Italian theory exam (patente A/B). Sources and how sure we are: patente/EXAM_RULES.md.
// Anything not confirmed by an official source is a setting here, never a value hidden in the code.

export const EXAM = {
  // Confirmed: Decreto dirigenziale prot. 439 of 13-12-2021 (quoting DM 27-10-2021).
  questions: 30,
  seconds: 20 * 60,
  maxErrors: 3,
  // Confirmed: Ministry candidate manual "Quiz Patenti 3.0" §4.3 — statements one by one, groups of ten.
  pageSize: 10,

  // Not confirmed by an official text (see EXAM_RULES.md).
  blankIsError: true,
  autoSubmit: true,
  canChangeAnswers: true,
  // Statements per official topic (argomento 1–25). The decree only says "at random".
  // Private sources: 2 statements from 5 topics, 1 from each other topic (5×2 + 20×1 = 30).
  topicWeights: {
    confirmed: false,
    default: 1,
    double: [12, 13, 14, 17, 22] // safety distance, traffic rules, precedence examples, motorways/misc, physical condition & alcohol
  }
};

// Practice tests at the end of each season; each season can override these in seasons.json.
export const SEASON_TEST = { questions: 20, seconds: 15 * 60, maxErrors: 2 };

// Readiness rule of thumb: book the real exam once the last simulations are consistently at or under this.
export const READY = { lastAttempts: 5, maxErrors: 2 };

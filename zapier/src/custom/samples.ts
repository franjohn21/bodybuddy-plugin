/** Static samples Zapier shows before a user has run a step. Shapes match what the BodyBuddy tools return. */
export const todaySample = {
  id: '2026-12-09',
  date: '2026-12-09',
  timezone: 'America/Los_Angeles',
  planned: [{ id: 'evt_walk', what: '30 minute walk', by: '18:00', status: 'open' }],
  logged: [{ id: 'evt_lunch', what: 'Turkey sandwich and an apple', kind: 'food', calories: 520, proteinGrams: 32 }],
  nutrition: { calories: 520, proteinGrams: 32, calorieTarget: 1900, proteinTargetGrams: 120 },
  streakDays: 4,
};

export const loggedItemSample = {
  id: 'evt_lunch',
  what: 'Turkey sandwich and an apple',
  kind: 'food',
  calories: 520,
  proteinGrams: 32,
  date: '2026-12-09',
};

export const commitmentSample = { id: 'evt_walk', what: '30 minute walk', when: 'today', by: '18:00', saved: true };
export const doneSample = { id: 'evt_walk', what: '30 minute walk', status: 'done' };
export const mealSample = { id: 'evt_lunch', what: 'Turkey sandwich and an apple', meal: 'lunch', calories: 520, proteinGrams: 32 };
export const planSample = { saved: true, message: 'BodyBuddy is setting up your plan and will text it to you.' };

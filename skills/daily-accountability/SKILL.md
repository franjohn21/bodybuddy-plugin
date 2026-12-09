---
name: bodybuddy-daily-accountability
description: Hold the user to their health plan with BodyBuddy. Use when the user says what they will do today (a workout, a walk, a meal), asks what they committed to, finishes something, describes a meal they ate, or wants a workout or meal plan saved so someone holds them to it.
---

1. "What did I say I would do today?" or "how is my day going": call `get_today` and answer from what it returns: what is planned, what is done, what has been eaten.
2. The user says they will do something ("hold me to a 30 minute walk by 6pm"): call `commit_to` with the commitment and the deadline if they gave one. BodyBuddy texts them to check in.
3. The user finished something: call `get_today` to find the matching item, then `mark_done` on it.
4. The user describes a meal: call `log_meal` with what they ate and roughly how much. Report the calories and protein it saved.
5. The user has a full workout or meal plan (often one you just wrote together): call `save_plan` with the whole plan. BodyBuddy sets it up and texts it to them.

Act only for the signed-in member. Nothing can be deleted through these tools. If a tool says the account is not connected, ask the user to sign in to BodyBuddy in Integrations.

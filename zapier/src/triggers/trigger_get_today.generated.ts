// GENERATED: Do not modify

import { defineTrigger } from "zapier-platform-core";
import { loggedItemSample } from "../custom/samples.js";
import { performLoggedItems } from "../custom/today.js";

const trigger_get_today = defineTrigger({
  key: "trigger_get_today",
  noun: "Logged Item",

  display: {
    label: "New Logged Item",
    description: "Triggers when you log something in BodyBuddy, like a meal or a finished workout.",
  },

  operation: {
    perform: performLoggedItems,
      sample: loggedItemSample,
  },
});

export default trigger_get_today;

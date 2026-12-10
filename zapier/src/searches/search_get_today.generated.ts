// GENERATED: Do not modify

import { defineSearch } from "zapier-platform-core";
import { todaySample } from "../custom/samples.js";
import { performTodaySummary } from "../custom/today.js";

const search_get_today = defineSearch({
  key: "search_get_today",
  noun: "Day",

  display: {
    label: "Find Today's Summary",
    description: "Finds today's summary: planned items and their status, what you logged, calories and protein against your targets, and your streak.",
  },

  operation: {
    perform: performTodaySummary,
      inputFields: [
        {
          "key": "day",
          "label": "Day",
          "type": "string",
          "choices": [
                "today"
          ],
          "default": "today",
          "required": false,
          "helpText": "BodyBuddy returns today in your own time zone."
    }
  ],
      sample: todaySample,
  },
});

export default search_get_today;

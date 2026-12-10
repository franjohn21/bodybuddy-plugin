// GENERATED: Do not modify

import { defineCreate } from "zapier-platform-core";
import mcp from "../mcp.js";

import { mealSample } from "../custom/samples.js";

const create_log_meal = defineCreate({
  key: "create_log_meal",
  noun: "Meal",

  display: {
    label: "Log Meal",
    description: "Logs a meal from a plain description. BodyBuddy estimates calories and protein.",
  },

  operation: {
    perform: async (z, bundle) => {
          const results = await mcp.callTool({name: 'log_meal', arguments: bundle.inputData, filter: 'structuredContent ? structuredContent : content'});
    return Array.isArray(results) ? (results.length > 0 ? { results } : results[0]) : results;
        },
      inputFields: [
        {
          "key": "what",
          "label": "What You Ate",
          "helpText": "Example: turkey sandwich and an apple.",
          "type": "string",
          "required": true,
          "list": false
    },
        {
          "key": "meal",
          "label": "Meal",
          "type": "string",
          "required": true,
          "choices": [
                "breakfast",
                "lunch",
                "dinner",
                "snack"
          ],
          "list": false
    },
        {
          "key": "portion",
          "label": "Portion",
          "helpText": "Optional. Example: large bowl.",
          "type": "string",
          "required": false,
          "list": false
    }
  ],
      sample: mealSample,
  },
});

export default create_log_meal;

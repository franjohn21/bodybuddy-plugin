// GENERATED: Do not modify

import { defineCreate } from "zapier-platform-core";
import mcp from "../mcp.js";

import { planSample } from "../custom/samples.js";

const create_save_plan = defineCreate({
  key: "create_save_plan",
  noun: "Plan",

  display: {
    label: "Save Plan",
    description: "Saves a whole workout or meal plan to BodyBuddy, which sets it up and texts it to you.",
  },

  operation: {
    perform: async (z, bundle) => {
          const results = await mcp.callTool({name: 'save_plan', arguments: bundle.inputData, filter: 'structuredContent ? structuredContent : content'});
    return Array.isArray(results) ? (results.length > 0 ? { results } : results[0]) : results;
        },
      inputFields: [
        {
          "key": "plan",
          "label": "Plan",
          "helpText": "The full plan, as written. Example: Monday push, Wednesday pull, Friday legs, 45 minutes each.",
          "type": "text",
          "required": true,
          "list": false
    }
  ],
      sample: planSample,
  },
});

export default create_save_plan;

// GENERATED: Do not modify

import { defineCreate } from "zapier-platform-core";
import mcp from "../mcp.js";

import { doneSample } from "../custom/samples.js";

const create_mark_done = defineCreate({
  key: "create_mark_done",
  noun: "Commitment",

  display: {
    label: "Mark Commitment Done",
    description: "Checks off one of today's planned items in BodyBuddy.",
  },

  operation: {
    perform: async (z, bundle) => {
          const results = await mcp.callTool({name: 'mark_done', arguments: bundle.inputData, filter: 'structuredContent ? structuredContent : content'});
    return Array.isArray(results) ? (results.length > 0 ? { results } : results[0]) : results;
        },
      inputFields: [
        {
          "key": "id",
          "label": "Planned Item",
          "helpText": "One of today's planned items.",
          "type": "string",
          "required": true,
          "list": false,
          "dynamic": "list_planned_items.id.what"
    }
  ],
      sample: doneSample,
  },
});

export default create_mark_done;

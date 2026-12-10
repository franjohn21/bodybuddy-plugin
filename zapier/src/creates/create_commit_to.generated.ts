// GENERATED: Do not modify

import { defineCreate } from "zapier-platform-core";
import mcp from "../mcp.js";

import { commitmentSample } from "../custom/samples.js";

const create_commit_to = defineCreate({
  key: "create_commit_to",
  noun: "Commitment",

  display: {
    label: "Create Commitment",
    description: "Saves something you will do today or tomorrow as a commitment. BodyBuddy texts you to make sure it happens.",
  },

  operation: {
    perform: async (z, bundle) => {
          const results = await mcp.callTool({name: 'commit_to', arguments: bundle.inputData, filter: 'structuredContent ? structuredContent : content'});
    return Array.isArray(results) ? (results.length > 0 ? { results } : results[0]) : results;
        },
      inputFields: [
        {
          "key": "what",
          "label": "What",
          "helpText": "What you will do, in your own words. Example: 30 minute walk.",
          "type": "string",
          "required": true,
          "list": false
    },
        {
          "key": "when",
          "label": "Day",
          "helpText": "Today unless you choose tomorrow.",
          "type": "string",
          "required": false,
          "choices": [
                "today",
                "tomorrow"
          ],
          "list": false
    },
        {
          "key": "by",
          "label": "Done By",
          "helpText": "Time you will have it done, as HH:MM on a 24 hour clock. Example: 18:00.",
          "type": "string",
          "required": false,
          "list": false
    },
        {
          "key": "kind",
          "label": "Type",
          "type": "string",
          "required": false,
          "choices": [
                "food",
                "exercise",
                "sleep",
                "general"
          ],
          "list": false
    }
  ],
      sample: commitmentSample,
  },
});

export default create_commit_to;

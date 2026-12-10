import zapier from 'zapier-platform-core';

import packageJson from '../package.json' with { type: 'json' };

import mcp from './mcp.js';
import generatedActions from "./actions.generated.js";
import { listPlannedItems } from './custom/today.js';

export default mcp.defineApp({
  ...generatedActions,
  version: packageJson.version,
  platformVersion: zapier.version,

  triggers: {
    ...generatedActions.triggers,
    [listPlannedItems.key]: listPlannedItems,
  },
})

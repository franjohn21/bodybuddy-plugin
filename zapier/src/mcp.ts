import { MCPIntegration } from '@zapier/mcp-integration';

import transformer from './transformer.js';
import packageJson from '../package.json' with { type: 'json' };

export default new MCPIntegration({
  name: packageJson.name,
  version: packageJson.version,
  serverUrl: 'https://api.bodybuddy.app/mcp/coach',
  transport: 'streamable',
  transformer,
  auth: {
    type: 'oauth',
  },
});

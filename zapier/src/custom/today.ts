import { defineTrigger, type Bundle, type ZObject } from 'zapier-platform-core';

import mcp from '../mcp.js';

interface PlannedItem {
  id: string;
  what: string;
  by: string | null;
  status: string;
}

interface LoggedItem {
  id: string;
  what: string;
  kind: string;
  calories: number | null;
  proteinGrams: number | null;
}

interface Today {
  date: string;
  timezone: string;
  planned: PlannedItem[];
  logged: LoggedItem[];
  nutrition: Record<string, number>;
  streakDays: number;
}

/** Reads today's summary for the connected member through the get_today tool. */
async function readToday(): Promise<Today> {
  const result = await mcp.callTool({
    name: 'get_today',
    arguments: {},
    filter: 'structuredContent ? structuredContent : content',
  });
  const today = (Array.isArray(result) ? result[0] : result) as Today | undefined;
  if (!today?.date) throw new Error('BodyBuddy did not return today\'s summary.');
  return today;
}

/** Search: today's summary as one record, keyed by the member's local date. */
export async function performTodaySummary(_z: ZObject, _bundle: Bundle) {
  const today = await readToday();
  return [{ id: today.date, ...today }];
}

/** Trigger: everything the member has logged today, newest data first, one record per item. */
export async function performLoggedItems(_z: ZObject, _bundle: Bundle) {
  const today = await readToday();
  return [...today.logged].reverse().map((item) => ({ ...item, date: today.date }));
}

/** Hidden trigger that feeds the "Planned Item" dropdown on Mark Something Done. */
export const listPlannedItems = defineTrigger({
  key: 'list_planned_items',
  noun: 'Planned Item',
  display: {
    label: 'List Planned Items',
    description: 'Lists what the member planned for today.',
    hidden: true,
  },
  operation: {
    perform: async () => {
      const today = await readToday();
      return today.planned.map((item) => ({
        id: item.id,
        what: item.by ? `${item.what} (by ${item.by})` : item.what,
        status: item.status,
      }));
    },
  },
});

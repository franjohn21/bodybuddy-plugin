import { defineTransformer, extendAction, withNamedImport } from '@zapier/mcp-integration';

/** Sets the Zapier-convention label on a built action. */
function labeled<T extends { display?: { label?: string } }>(action: T, label: string): T {
  return { ...action, display: { ...action.display, label } };
}

/** Plain, user-facing copy for each generated action; the MCP tool text is written for AI assistants. */
export default defineTransformer({
  transformCreate: (action) => {
    switch (action.key) {
      case 'create_commit_to':
        return labeled(extendAction(action)
          .replaceNoun('Commitment')
          .replaceDescription('Saves something you will do today or tomorrow as a commitment. BodyBuddy texts you to make sure it happens.')
          .modifyField('what', (f) => ({ ...f, label: 'What', helpText: 'What you will do, in your own words. Example: 30 minute walk.' }))
          .modifyField('when', (f) => ({ ...f, label: 'Day', helpText: 'Today unless you choose tomorrow.' }))
          .modifyField('by', (f) => ({ ...f, label: 'Done By', helpText: 'Time you will have it done, as HH:MM on a 24 hour clock. Example: 18:00.' }))
          .modifyField('kind', (f) => ({ ...f, label: 'Type' }))
          
          .replaceSample(withNamedImport('../custom/samples.js', 'commitmentSample'))
          .build(), 'Create Commitment');
      case 'create_mark_done':
        return labeled(extendAction(action)
          .replaceNoun('Commitment')
          .replaceDescription("Checks off one of today's planned items in BodyBuddy.")
          .modifyField('id', (f) => ({ ...f, label: 'Planned Item', helpText: "One of today's planned items.", dynamic: 'list_planned_items.id.what' }))
          
          .replaceSample(withNamedImport('../custom/samples.js', 'doneSample'))
          .build(), 'Mark Commitment Done');
      case 'create_log_meal':
        return labeled(extendAction(action)
          .replaceNoun('Meal')
          .replaceDescription('Logs a meal from a plain description. BodyBuddy estimates calories and protein.')
          .modifyField('what', (f) => ({ ...f, label: 'What You Ate', helpText: 'Example: turkey sandwich and an apple.' }))
          .modifyField('meal', (f) => ({ ...f, label: 'Meal' }))
          .modifyField('portion', (f) => ({ ...f, label: 'Portion', helpText: 'Optional. Example: large bowl.' }))
          
          .replaceSample(withNamedImport('../custom/samples.js', 'mealSample'))
          .build(), 'Log Meal');
      case 'create_save_plan':
        return labeled(extendAction(action)
          .replaceNoun('Plan')
          .replaceDescription('Saves a whole workout or meal plan to BodyBuddy, which sets it up and texts it to you.')
          .modifyField('plan', (f) => ({ ...f, label: 'Plan', type: 'text', helpText: 'The full plan, as written. Example: Monday push, Wednesday pull, Friday legs, 45 minutes each.' }))
          
          .replaceSample(withNamedImport('../custom/samples.js', 'planSample'))
          .build(), 'Save Plan');
      default:
        return action;
    }
  },
  transformSearch: (action) =>
    labeled(extendAction(action)
      .replaceNoun('Day')
      .replaceDescription("Finds today's summary: planned items and their status, what you logged, calories and protein against your targets, and your streak.")
      .replacePerform(withNamedImport('../custom/today.js', 'performTodaySummary'))
      .replaceSample(withNamedImport('../custom/samples.js', 'todaySample'))
      .appendFields({ key: 'day', label: 'Day', type: 'string', choices: ['today'], default: 'today', required: false, helpText: 'BodyBuddy returns today in your own time zone.' })
      .build(), "Find Today's Summary"),
  transformTrigger: (action) =>
    labeled(extendAction(action)
      .replaceNoun('Logged Item')
      .replaceDescription('Triggers when you log something in BodyBuddy, like a meal or a finished workout.')
      .replacePerform(withNamedImport('../custom/today.js', 'performLoggedItems'))
      .replaceSample(withNamedImport('../custom/samples.js', 'loggedItemSample'))
      .build(), 'New Logged Item'),
});

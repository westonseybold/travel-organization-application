# VisitedEditor

Panel with the "I've taken this trip" toggle and, once visited, a VisitsField with a date and notes for each trip. Saves as you edit.

## Files

- VisitedEditor.component.tsx: composes the shared ToggleRow and VisitsField
- useVisitedEditor.hook.ts: before turning "visited" **off**, asks for confirmation if any visits exist, because the API then deletes all visits and their notes
- VisitedEditor.types.ts: `VisitedEditorProps`, `VisitedChanges`
- VisitedEditor.styles.ts

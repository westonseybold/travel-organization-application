# VisitedBadge

Pill showing "✓ Visited · Jul 2024", "✓ Visited 3× · last Jul 2024" (forest fill) or "Not yet" (outline). Styled for cream surfaces.

## Files

- VisitedBadge.component.tsx: also formats the month/year inline (one-off helper)
- VisitedBadge.styles.ts

## Notes

Props: `visited`, `visits?`. Shows the most recent visit date, and a count for repeat visits ("✓ Visited 3× · last Jul 2024").

Always one line: the badge has `flexShrink: 1` and its text `numberOfLines={1}`, so in a tight row it ends in "…" instead of wrapping. SeasonBadge has `flexShrink: 0`, so it's the visited badge that gives way.

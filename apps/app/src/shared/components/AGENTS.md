# apps/app/src/shared/components — reusable UI building blocks

All of these are styled for the dark green background unless noted. Each folder has its own `AGENTS.md` with props and usage.

| Component | Purpose | Used by |
|---|---|---|
| `Button` | Primary (cream), secondary (outline) and danger buttons, with a loading spinner | list header, detail, form |
| `Chip` | Toggleable pill | FilterBar, SeasonPicker |
| `TextField` | Labelled text input. Also exports `fieldStyles`, which every input uses | form, VisitsField, ImageUrlField, DateField |
| `DateField` | YYYY-MM-DD date input. `.web.tsx` uses the browser date picker | VisitsField |
| `VisitsField` | One row per trip (date + notes + remove) + "Add another visit" | VisitedEditor, form |
| `ToggleRow` | Label + Switch row ("I've taken this trip") | VisitedEditor, form |
| `ImagePickButton` | Opens the photo library / file chooser and returns picked assets | PhotoManager, PhotoInputs |
| `ImageUrlField` | "Paste an image URL" input + Add button; checks for http(s) | PhotoManager, PhotoInputs |
| `SeasonBadge` | Season pill with an icon (for cream surfaces) | LocationCard, LocationInfo |
| `VisitedBadge` | "✓ Visited 3× · last Jul 2024" / "Not yet" pill, one line with "…" when tight (for cream surfaces) | LocationCard |
| `ErrorText` | Inline error message; renders nothing when there's no error | every page |
| `AppProviders` | App-wide providers. `.web.tsx` adds MantineProvider; native passes through | `src/app/_layout.tsx` |

Shared components take data through props and never call the API themselves. The page hook that uses them does that.

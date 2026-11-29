# apps/api/data — the CSV "database"

- `locations.csv` — one row per location. Read/written only by `src/locations/locations.repository.ts`.
- `uploads/` — image files uploaded from the UI, named `<uuid>.<ext>`, served at `http://localhost:4000/uploads/<file>`. Committed to git so photos travel with the data.

## locations.csv columns

| Column | Type | Notes |
|---|---|---|
| `id` | slug | Unique, generated from the name on create. Never change an existing id (URLs use it). |
| `name` | text | Display name, e.g. `Sky Pond` |
| `town` | text | Town it's in or nearest base town |
| `region` | text | State / province / region |
| `country` | text | Used by the Country filter, so keep spelling consistent (`USA`, `Canada`, `Italy`…) |
| `idealSeason` | `Spring` \| `Summer` \| `Fall` \| `Winter` | Northern-hemisphere calendar season |
| `visited` | `true` \| `false` | |
| `visits` | JSON array | Every trip, oldest first: `[{"date":"2024-07-15","notes":"Sunrise hike"}]`. Empty when not visited. Stored as JSON because notes can contain any text, and CSV quoting handles the commas. An older `visitedDates` column (dates separated by `\|`) is still read for backwards compatibility. |
| `description` | text | Short write-up shown on the detail page |
| `images` | URLs separated by `\|` | Full web URLs, or `/uploads/<file>` for uploaded photos. Aim for 3+. |

## Editing by hand

- It's fine to edit the CSV in a spreadsheet or text editor while the API is stopped (the API re-reads the file on each request, but a save from the UI would overwrite unsaved hand edits).
- Quote any field containing commas. Spreadsheet apps do this automatically.
- To add photos for a row automatically, leave `images` empty and run `npm run images:seed`.

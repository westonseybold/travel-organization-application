# apps/api/data — CSV copy of the data

The live data is in **Cloudflare D1** (`travel-plans` database), **one list per user**. `locations.csv` is a human-readable copy of *one user's* list:
the source for `npm run db:import -- --owner <user>` and the target of `npm run db:export -- --owner <user>`. The user must have signed in once. Commit an export now and then as a backup.

Uploaded photos are in KV, not here. The CSV only holds their `/uploads/...` paths.

## locations.csv columns

| Column | Type | Notes |
|---|---|---|
| `id` | slug | Unique. Never change an existing id (URLs use it). |
| `name` | text | Display name, e.g. `Sky Pond` |
| `town` | text | Town it's in or nearest base town |
| `region` | text | State / province / region |
| `country` | text | Used by the Country filter, so keep spelling consistent (`USA`, `Canada`, `Italy`…) |
| `idealSeason` | `Spring` \| `Summer` \| `Fall` \| `Winter` | Northern-hemisphere calendar season |
| `visited` | `true` \| `false` | |
| `visits` | JSON array | `[{"date":"2024-07-15","notes":"Sunrise hike"}]`, oldest first. An older `visitedDates` column (`\|`-separated dates) is still read on import. |
| `description` | text | Shown on the detail page |
| `images` | URLs separated by `\|` | Full web URLs, or `/uploads/<key>` for uploaded photos |
| `imageFocus` | JSON object | Per-image focus point in %: `{"<image>":{"x":30,"y":65}}`. Empty = all centred |
| `updatedBy`, `updatedAt` | text | Written by export; who last changed the row and when |

## Editing by hand

Export → edit in a spreadsheet → import with `--replace`:

```
npm run db:export -- --owner westonseybold --remote
npm run db:import -- --owner westonseybold --remote --replace
```

Row order in the CSV = order on the home page.

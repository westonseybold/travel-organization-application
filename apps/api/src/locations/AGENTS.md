# apps/api/src/locations — the locations resource

Every request flows through five layers. Each layer only talks to the one directly below it.

```
locations.routes.ts      URL + method → controller method. Multer for multipart uploads. Nothing else.
        ↓
locations.controller.ts  HTTP only: pull params/body/files off `req`, call handler, pick status code, `res.json`.
        ↓
locations.handler.ts     Use case + input validation: turns untrusted `unknown` bodies into typed
                         CreateLocationInput / UpdateLocationInput, rejects bad input with HttpError 400.
        ↓
locations.service.ts     Business rules (no HTTP, no CSV):
                         - id = unique slug of the name (`sky-pond`, `sky-pond-2`, …)
                         - visits are sorted oldest first (same-date visits allowed, each keeps its notes)
                         - visited=false always clears visits
                         - images dropped from a location have their uploaded files deleted
                         - 404 when a location doesn't exist
        ↓
locations.repository.ts  Data access. The ONLY file that knows about locations.csv and the uploads folder.
                         Serialises writes through a queue and writes via temp-file + rename.
```

## Where does new code go?

| Change | Layer |
|---|---|
| New URL or HTTP method | routes + controller (then down through the others) |
| New request field / validation rule | handler |
| Rule like "X must be true when Y" | service |
| Storage format, new column, new storage backend | repository |

## Migrating off CSV

Replace the internals of `locations.repository.ts` (Google Sheets, SQLite, Postgres…) keeping the same exported methods (`findAll`, `findById`, `create`, `update`, `delete`, `saveImageFiles`, `deleteImageFile`). No other layer should need to change.

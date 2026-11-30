# apps/api/src/locations — the locations resource

Every request flows through five layers. Each layer only talks to the one directly below it.

**Locations are per user.** Each row has an `owner_id` (users.id). The repository takes the owner on *every* call and puts it in every WHERE, so a user can only ever see, change or delete their own locations. Someone else's id is just "not found" (404), never 403, so ids don't leak.
Repository, service and handler are factories wired together in `src/container.ts`.

```
locations.routes.ts      URL + method → controller method. Nothing else.
        ↓
locations.controller.ts  HTTP only (Hono Context): params, JSON/multipart body, c.var.user → handler; status codes.
        ↓
locations.handler.ts     Use case + input validation: untrusted `unknown` bodies → typed
                         CreateLocationInput / UpdateLocationInput (incl. imageFocus: {x,y} 0–100, rounded);
                         checks uploaded files (images only, ≤10, ≤15 MB). Turns the signed-in user into the
                         service's Actor (owner id + `updatedBy` name).
        ↓
locations.service.ts     Business rules (no HTTP, no SQL):
                         - every call takes an Actor { id, name }: owner scope + updatedBy
                         - id = slug of the name, unique across ALL users (`sky-pond`, `sky-pond-2`, …)
                         - visits sorted oldest first (same-date visits allowed, each keeps its notes)
                         - visited=false always clears visits
                         - every create/update stamps updatedBy + updatedAt
                         - images dropped from a location are deleted via the uploads service
                         - imageFocus keeps only entries for images the location still has
                         - 404 when a location doesn't exist
        ↓
locations.repository.ts  D1 SQL for the `locations` table, always `WHERE … owner_id = ?`. visits, images and
                         image_focus are JSON text columns; `position` keeps each owner's list order.
```

## Where does new code go?

| Change | Layer |
|---|---|
| New URL or HTTP method | routes + controller (then down through the others) |
| New request field / validation rule | handler |
| Rule like "X must be true when Y" | service |
| New column / storage change | migration + repository (+ `packages/shared` type) |

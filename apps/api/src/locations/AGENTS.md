# apps/api/src/locations — the locations resource

Every request flows through five layers. Each layer only talks to the one directly below it.
Repository, service and handler are factories wired together in `src/container.ts`.

```
locations.routes.ts      URL + method → controller method. Nothing else.
        ↓
locations.controller.ts  HTTP only (Hono Context): params, JSON/multipart body, c.var.user → handler; status codes.
        ↓
locations.handler.ts     Use case + input validation: untrusted `unknown` bodies → typed
                         CreateLocationInput / UpdateLocationInput; checks uploaded files (images only,
                         ≤10, ≤15 MB). Turns the signed-in user into the `updatedBy` name.
        ↓
locations.service.ts     Business rules (no HTTP, no SQL):
                         - id = unique slug of the name (`sky-pond`, `sky-pond-2`, …)
                         - visits sorted oldest first (same-date visits allowed, each keeps its notes)
                         - visited=false always clears visits
                         - every create/update stamps updatedBy + updatedAt
                         - images dropped from a location are deleted via the uploads service
                         - 404 when a location doesn't exist
        ↓
locations.repository.ts  D1 SQL for the `locations` table. visits/images are JSON text columns;
                         `position` keeps list order (new rows go last).
```

## Where does new code go?

| Change | Layer |
|---|---|
| New URL or HTTP method | routes + controller (then down through the others) |
| New request field / validation rule | handler |
| Rule like "X must be true when Y" | service |
| New column / storage change | migration + repository (+ `packages/shared` type) |

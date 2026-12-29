# IconButton changelog

## 0.3.0 — 2026-12-29

### Deprecated

- `color` works as `variant`, for people and agents who bring that name from another library. Write `variant`; `npm run codemod` renames it.

## 0.2.1 — 2026-12-23

- xs and s are 44px squares on touch screens, so neighbours no longer share a target.

## 0.2.0 — 2026-12-23

- `variant` paints its metal.
- The 44px target of xs and s is real; the root used to clip it.

## 0.1.0 — 2026-12-21

- First version.

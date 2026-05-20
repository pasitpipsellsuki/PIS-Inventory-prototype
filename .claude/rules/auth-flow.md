# Authentication Flow

## Overview

PIS uses **refId-based authentication**. There are no cookies or JWT tokens — every API call includes a `ref_id` query param. Sessions are validated server-side against this refId.

## refId Lifecycle

1. **Initial value**: empty string — `useIframe()` store initializes `refId` as `''`
2. **On navigation**: Route guard reads `?ref_id=XXX` from the URL and calls `SET_REF_ID(id)` → store updates
3. **Standalone mode**: Pass `?ref_id=xxx` manually in the URL (e.g. during local dev)

`SET_REF_ID` in `src/stores/Iframe/Iframe.ts`:
```typescript
SET_REF_ID(id: string) {
  this.refId = id
}
```

## Session Check

`IdentityProvider.checkSession(refId)` → `GET /session?ref_id={refId}`

Called on app init. If session is invalid, user is redirected to `/session-expired`.

## Permissions

`PermissionProvider.getPermissions(refId)` → `GET /permissions?ref_id={refId}`

Returns array of allowed actions. Stored in `usePermission()` store.

```typescript
enum PermissionListEnum {
  VIEW = 'view',
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete'
}

// Usage:
storePermission.GET_PERMISSION(PermissionListEnum.CREATE)  // returns permission string or '' if not found
```

## 401/403 Handling

Every Provider has an axios interceptor:
```typescript
if (error.response?.status === 403 || error.response?.status === 401) {
  router.push({ path: '/session-expired', query: { ref_id: storeIframe.refId } })
}
```

## Embedded vs Standalone

| Context | refId Source |
|---------|-------------|
| Standalone (local dev) | URL `?ref_id=xxx` query param (set manually) |
| Embedded in iframe | URL `?ref_id=xxx` passed by parent app |

When `appName` is non-empty in the Iframe store, the app is in embedded mode and navigation/modals are delegated to the parent via postMessage instead of handled internally.

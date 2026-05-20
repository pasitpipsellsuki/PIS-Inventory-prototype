# Project Context

## What is PIS Frontend

**Product Information System (PIS)** is the product catalog management app within the Sellsuki/Patona platform. It allows merchants to:

- View, search, and filter their product list
- Add new products (physical, digital, service types)
- Edit existing products and variants
- Delete products
- Manage product images via file service
- Select product type before creating

## Deployment Modes

PIS frontend runs in two modes:

| Mode | How | Navigation |
|------|-----|-----------|
| **Standalone** | Direct URL access | Vue Router handles all navigation |
| **Embedded** | Inside an `<iframe>` in Sellercenter | Delegates navigation/modals to parent via postMessage |

Detected via `?app_name=` query param → stored in `useIframe().appName`.

## Related Systems

| System | Relationship |
|--------|-------------|
| Sellercenter | Parent app that embeds PIS as an iframe |
| PIS Backend API | Product CRUD, session validation, permissions |
| File Service | Image upload/storage |
| CloudFront CDN | Serves product images |

## Environments

| Env | API Domain |
|-----|-----------|
| Development | `api.dev-th.sellsuki.com/pis` or internal staging |
| Staging | staging API |
| Production | production API |

## Target Users

Thai SMB merchants managing their product catalog. Primary UI language: Thai.

## Product Types

| Type | Icon | Description |
|------|------|-------------|
| `physical` | `solid-shopping-bag` | Physical goods |
| `digital` | `solid-qr-code` | Digital products/downloads |
| `service` | `solid-users` | Services |

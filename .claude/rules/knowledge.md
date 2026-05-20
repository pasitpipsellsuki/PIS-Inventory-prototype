# Knowledge Files

`.claude/knowledge/` contains service context that is NOT auto-loaded.
Do NOT read all files upfront — read only what your task requires.

## Inventory

| File | Contains | Read when |
|------|----------|-----------|
| `config.md` | Environment variables, constants, Vite config | Adding env vars or config fields |
| `routing.md` | Vue Router routes, route guard, navigation patterns | Adding/modifying views or routes |
| `api-services.md` | Module/Provider pattern, API endpoints per domain | Adding/modifying API calls or stores |
| `data-models.md` | Product/Variant/Permission entity types, Pinia state shapes | Working with entities or store state |

## Rules

- Read the file(s) relevant to your task BEFORE making changes in that area
- When delegating to sub-agents, tell them WHICH knowledge files to read (not "all")
- After creating new domains or routes, update the relevant knowledge file

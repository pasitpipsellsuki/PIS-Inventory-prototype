# Start Dev Server

Start the Vite dev server for local development.

## Steps
1. Check if `node_modules` exists, if not run `npm install`
2. Start the dev server: `npm run dev`
3. Report the local URL (default: http://localhost:5173)

## Notes
- Uses `.env.development` by default
- Ensure `VITE_REF_ID` and `VITE_X_USER_ID` are set in `.env.development` for standalone dev
- If connecting to internal staging APIs (`*.internal.*`), VPN may be required

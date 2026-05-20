# Build

Run TypeScript type checking and Vite build.

## Steps
1. Run type check: `npm run type-check`
2. If type errors occur, list them and suggest fixes
3. Run build for target environment:
   - `npm run build:dev` — development build
   - `npm run build:staging` — staging build
   - `npm run build:production` — production build
4. If build succeeds, report output from `dist/`

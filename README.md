# Financial Dashboard (Next.js 14 + Tailwind + Recharts)

A WealthElite-style financial dashboard with PDF export and mock APIs.

## Quickstart
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build & Export PDF
- Use the **Download PDF** button on the top-right of the dashboard to export an A4 PDF snapshot.

## Data Sources
- All data comes from mock API routes under `app/api/*`. The **3D/7D/10D/30D** filter triggers refetch.

## Production Build
```bash
npm run build
npm start
```

## Capacitor (Android/iOS)
This project can be wrapped as a mobile app using Capacitor.

```bash
# 1) Build a static export
npx next build && npx next export

# 2) Initialize Capacitor, add platforms
npx cap init
npx cap add android
npx cap add ios

# 3) Sync the exported site
npx cap sync

# 4) Open the native projects
npx cap open android
npx cap open ios
```

Ensure `webDir` in `capacitor.config.ts` is set to `out` (Next.js static export folder).

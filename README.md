# Safety Manpower Planning (HSE)

A Health, Safety & Environment (HSE) module for planning safety manpower on construction / oil & gas projects. It follows a simple workflow:

**Step 1 — Available** · enter the project's total available safety manpower per role
**Step 2 — Distribute** · the Project Manager distributes required manpower by year, month and area
**Step 3 — Hiring Need** · the system compares available vs required and shows hiring need or surplus per role

```
Available Manpower − Required Manpower = Gap
  Available < Required  →  Need Hiring  (red)
  Available = Required  →  OK           (green)
  Available > Required  →  Surplus      (blue)
```

Because the available pool is reused every month, the requirement is sized to the **peak month** when "All (peak)" is selected, or to a specific month when one is chosen.

## Features

- KPI dashboard cards (Available, Required, Hiring Need, Surplus, Net Position, Pending Approvals)
- Available vs Required by role, monthly trend, and distribution-by-area charts
- Full-year monthly planning (Year + 12 months — no fixed weeks)
- Distribution by Year / Month / Area / Role / Required quantity / Notes
- Hiring Analysis with per-role action ("Hire N" / "Surplus N" / "OK")
- Full Year View matrix (Area or Role × Jan–Dec)
- Scope filters: Year, Month, multi-select Areas, Role
- Areas / Locations settings (add, edit, delete, activate/deactivate)
- Approval workflow: Draft → Submitted → Approved / Rejected
- Role-based permissions: Project Manager, Safety Manager, Admin (switchable in the header)
- Export to Excel; print / Save-as-PDF
- Color-coded status badges and a clean, responsive industrial HSE design

## Tech stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Recharts](https://recharts.org/) for charts
- [lucide-react](https://lucide.dev/) for icons
- [SheetJS (xlsx)](https://sheetjs.com/) for Excel export
- [Tailwind CSS](https://tailwindcss.com/) for layout utilities (colors are inline, so styling works even without Tailwind)

## Getting started

Requires [Node.js](https://nodejs.org/) 18+.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build
npm run build

# preview the production build
npm run preview
```

## Deploy to GitHub Pages

This repo includes a workflow at `.github/workflows/deploy.yml` that builds the
app and publishes it to GitHub Pages on every push to `main`.

One-time setup:

1. Push the project to a GitHub repository (see below).
2. In the repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the **Actions** tab).

The site will be published at `https://<your-username>.github.io/<repo>/`.
`vite.config.js` sets `base: "./"` so assets resolve correctly under that
subpath. The workflow uses `npm install`; once a `package-lock.json` is
committed you can switch it to `npm ci` and enable npm caching for faster runs.

## Project structure

```
safety-manpower-planning/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                  # React entry
    ├── App.jsx                   # renders the module
    ├── index.css                 # Tailwind + base styles
    └── SafetyManpowerPlanning.jsx# the full module (single file)
```

## Connecting your backend / database

The app runs fully in-memory out of the box (seeded demo data). To persist data,
wire the `db` adapter near the top of `src/SafetyManpowerPlanning.jsx` to your API.
The UI already updates optimistically; these calls just persist each change:

```js
const db = {
  async load() { /* return await api.get("/smp/state") */ return null; },
  async saveDistribution(rec) { /* POST/PUT /smp/distributions */ },
  async deleteDistribution(id) { /* DELETE /smp/distributions/:id */ },
  async savePool(pool) { /* PUT /smp/available-manpower */ },
  async saveArea(a) { /* POST/PUT /smp/areas */ },
  async deleteArea(id) { /* DELETE /smp/areas/:id */ },
};
```

`db.load()` returning `{ pool, areas, records }` hydrates the app on mount;
return `null` to keep the seeded demo data. Replace the seeded constants
(`POOL_DEFAULT`, `AREA_CATALOG_DEFAULT`, `seedDistributions`) with your real data
source as needed.

## Roles & permissions

| Action                                   | Project Manager | Safety Manager | Admin |
| ---------------------------------------- | :-------------: | :------------: | :---: |
| Set available manpower (pool)            |        –        |        ✓       |   ✓   |
| Create / edit / submit distributions     |        ✓        |        –       |   ✓   |
| Approve / reject distributions           |        –        |        ✓       |   ✓   |
| Manage areas (add/edit/delete/toggle)    |        –        |        –       |   ✓   |
| Delete records                           |        –        |        –       |   ✓   |

Use the role switcher in the top-right to preview each role.

## License

[MIT](./LICENSE)

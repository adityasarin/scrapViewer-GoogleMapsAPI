# scrapViewer

A standalone browser app for visualizing [Google Maps Scraper](https://github.com/gosom/google-maps-scraper) CSV output. Drop in one or more result files and explore every scraped business with interactive maps, charts, and rich detail views.

![scrapViewer](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3-teal) ![License](https://img.shields.io/badge/license-MIT-green)

---

## Features

- **Multi-file import** — drag-and-drop one or more `.csv` files; each gets a color-coded source chip
- **Searchable list** — filter by rating, category, website/email/phone presence, or source file
- **Sort & view modes** — sort by rating, review count, or name; switch between grid cards and table rows
- **Rich business detail** — every scraped field visualized:
  - Interactive map (OpenStreetMap, no API key needed)
  - Timezone-aware "Open Now" badge with full hours table
  - Popular times bar chart colored by busyness level
  - Star distribution chart
  - Photo gallery with lightbox
  - Customer reviews with pagination
  - Order online / reservations / menu links
  - Amenities & feature tags
- **Fully client-side** — no backend, no database, no API keys
- **Works as a static file** — `npm run build` produces a `dist/` folder you can open directly

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (bundled with Node)

### Install & run

```bash
cd scrapviewer
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
# Output is in dist/ — open dist/index.html directly or serve with any static host
```

---

## Usage

1. **Start the Google Maps Scraper** and let a job complete — it produces a `.csv` file in your `gmapsdata/` folder (e.g. `7b9b0bc9-44a5-4697-abc9-2a955363bdbb.csv`).

2. **Open scrapViewer** at `http://localhost:5173`.

3. **Drop the CSV file** onto the import zone, or click to browse. Multiple files can be imported at once or added incrementally — businesses from all files appear together in the list.

4. **Browse the list** — search, filter by category or rating, toggle contact-info filters. Click grid/table to switch views.

5. **Click any business** to open its full detail page.

---

## Data Format

scrapViewer expects CSV files produced by [gosom/google-maps-scraper](https://github.com/gosom/google-maps-scraper). The scraper outputs 34 columns including:

| Column | Type | Description |
|---|---|---|
| `title` | string | Business name |
| `category` | string | Google Maps category |
| `address` | string | Full address string |
| `latitude` / `longitude` | float | Coordinates |
| `review_rating` | float | Overall rating (0–5) |
| `review_count` | int | Total review count |
| `open_hours` | JSON | Per-day opening hours |
| `popular_times` | JSON | Hourly busyness 0–100% per day |
| `reviews_per_rating` | JSON | Count per star level (1–5) |
| `images` | JSON | Array of `{title, image}` |
| `user_reviews` | JSON | Array of customer reviews |
| `about` | JSON | Feature groups (accessibility, etc.) |
| `order_online` / `reservations` | JSON | Platform links |
| `complete_address` | JSON | Structured address fields |
| `owner` | JSON | Owner name and profile link |
| `emails` | string | Scraped contact emails |
| `website` / `phone` | string | Business contact info |

---

## Project Structure

```
scrapviewer/
├── src/
│   ├── utils/
│   │   ├── csvParser.js        # PapaParse wrapper + field normalization
│   │   ├── openHours.js        # Timezone-aware "Open Now" detection
│   │   ├── popularColors.js    # Busyness % → color mapping
│   │   └── formatters.js       # Rating, domain, truncation helpers
│   ├── store/
│   │   └── useBusinessStore.js # Zustand global state
│   ├── hooks/
│   │   ├── useBusinessFilter.js # Derived filtered + sorted list
│   │   └── useVirtualList.js    # Virtual scrolling for large tables
│   ├── pages/
│   │   ├── ImportPage.jsx
│   │   ├── ListPage.jsx
│   │   └── DetailPage.jsx
│   └── components/
│       ├── layout/              # AppShell, navigation
│       ├── import/              # DropZone, file chips
│       ├── list/                # BusinessCard, BusinessRow, FilterPanel
│       └── detail/              # 11 section components
└── public/
    └── favicon.svg
```

---

## Tech Stack

| Library | Purpose |
|---|---|
| [React 18](https://react.dev) | UI framework |
| [Vite 5](https://vitejs.dev) | Build tool & dev server |
| [Tailwind CSS 3](https://tailwindcss.com) | Styling |
| [Recharts](https://recharts.org) | Popular times & review charts |
| [Leaflet + React-Leaflet](https://react-leaflet.js.org) | Interactive maps (OpenStreetMap tiles) |
| [PapaParse](https://www.papaparse.com) | Browser-side CSV parsing |
| [Zustand](https://zustand-demo.pmnd.rs) | Global state management |
| [React Router v6](https://reactrouter.com) | Client-side routing (HashRouter) |
| [Lucide React](https://lucide.dev) | Icons |

---

## Notes

- **Data is session-only** — imported CSVs live in memory. Refreshing the page clears everything; re-import your files.
- **Results take time** — the scraper needs at least 3 minutes per job before results appear in the CSV.
- **Images may not load** — Google CDN thumbnail URLs can expire or be blocked by CORS. Broken images are hidden automatically.
- **HashRouter** — the app uses hash-based routing (`/#/list`) so it works when opened as a local file without a server.

---

## License

MIT

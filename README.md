# FloraDesk: Nursery Management & Agricultural Weather

FloraDesk is a 100% Vanilla JavaScript web application (no framework) that helps a plant nursery replace its paper stock tracking. The team can manage the plant inventory, follow key stock indicators, and check the weather of the nursery's city to plan watering.

Project built for the Simplon / YouCode Safi brief _"Connecting a web application to external services and data"_.

## Links

- GitHub: https://github.com/whoknowsl/FloraDesk-Gestion-de-P-pini-re-Mto-Agricole
- Presentation (Canva): https://share.gemini.google/UUUBhm7qocAA
- Jira board: project **FDG** [(FloraDesk: Gestion de Pépinière & Météo Agricole)](https://youssefodada11-1792404626511.atlassian.net/jira/software/projects/FDG/boards/34?filter=&groupBy=none&atlOrigin=eyJpIjoiOGMzODk3OGI5ZmJiNGE0M2FjNTE5ZDYxNjFmNDc4ZmEiLCJwIjoiaiJ9)
- Live demo: _add your GitHub Pages / Netlify / Vercel link here_

## Screenshots

![alt text](Screenshot_20261206_144542.png)
![alt text](Screenshot_20261206_144600.png)

```md
/home/whoknows/Pictures/Screenshot_20261206_144703.png
/home/whoknows/Pictures/Screenshot_20261206_144744.png
```

## Features

### Dashboard and KPIs

Calculated dynamically with `reduce` and `filter`:

- Number of references (plant species in stock)
- Total units in stock
- Total financial value of the inventory (in DH)

### Inventory management (full CRUD)

- Initial load of the plants from the local `plants.json` file with `fetch` and `async / await`
- Responsive grid of plant cards, updated without reloading the page
- **Add** a plant with a validated form (name, category, exposition, quantity, unit price, optional image URL)
- **Edit** a plant: the form opens pre-filled and the state and DOM update immediately
- **Delete** a plant after a confirmation modal
- **"Stock critique" badge** shown on a card when the quantity is low

### Search, filter and sort

- Dynamic text search by plant name
- Filter by category (Aromatique, Succulente, Arbre fruitier, Plante d'intérieur, Plante ornementale)
- Sort by name (A-Z / Z-A), price (ascending / descending) and stock quantity
- Search, category and sort work together
- Empty state when the inventory is empty or nothing matches the search

### Weather widget

- Choose a city from the list or type one (Rabat, Youssoufia, Nador, Safi, Casablanca, Agadir, Marrakech, Meknès...)
- Shows current temperature, wind speed and precipitation, with a short care tip
- Loading indicator while the data is fetched
- Clear error message when the city is not found or the network fails (`try / catch`)

### Persistence

- The inventory is saved in `localStorage`, so changes survive a page reload

## Tech stack

| Area      | Tool                                                   |
| --------- | ------------------------------------------------------ |
| Structure | HTML5 (semantic)                                       |
| Styling   | Tailwind CSS 4 (browser build via CDN)                 |
| Icons     | Font Awesome 7                                         |
| Logic     | Vanilla JavaScript (ES modules)                        |
| Data      | `plants.json` + `localStorage`                         |
| Weather   | Open-Meteo Geocoding API and Forecast API (no API key) |
| Workflow  | Git / GitHub, conventional commits, Jira               |

## Project structure

```
FloraDesk/
├── index.html          # Inventory page
├── script.js           # Entry point: events, CRUD, filters
├── plants.json         # Initial plant data
├── imgs/               # Default and empty-state images
├── pages/
│   └── meteo.html      # Weather page
└── js/
    ├── api.js          # fetch: plants.json and Open-Meteo
    ├── ui.js           # DOM rendering (cards, empty state, weather, errors)
    ├── validation.js   # Regex validation of the form
    ├── kpi.js          # KPI calculations
    └── meteo.js        # Weather page logic
```

The code separates **data** (`api.js`), **business logic** (`kpi.js`, `validation.js`) and **DOM rendering** (`ui.js`).

## Getting started

The app uses ES modules and `fetch`, so it must be served over HTTP. Opening `index.html` by double-click will not work.

1. Clone the repository
   ```bash
   git clone https://github.com/whoknowsl/FloraDesk-Gestion-de-P-pini-re-Mto-Agricole.git
   cd FloraDesk-Gestion-de-P-pini-re-Mto-Agricole
   ```
2. Start a local server, for example with the **Live Server** extension in VS Code (right-click `index.html`, then _Open with Live Server_), or:
   ```bash
   npx serve .
   ```
3. Open the address shown in the terminal (for example `http://127.0.0.1:5500`).

An internet connection is needed for Tailwind, Font Awesome and the weather API.

## Data model

Each plant is an object:

```json
{
  "id": 1796243925846,
  "name": "Menthe Verte",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "quantity": 46,
  "price": 15,
  "image": "https://..."
}
```

The inventory is stored under the `data` key in `localStorage`. To restore the original data, clear this key in DevTools (_Application → Local Storage_) and reload.

## Form validation (Regex)

| Field      | Rule                                                              |
| ---------- | ----------------------------------------------------------------- |
| Name       | Required, at least 3 characters                                   |
| Quantity   | Required, whole number (`^[0-9]+$`)                               |
| Unit price | Required, positive number, decimals allowed (for example `25.50`) |
| Image URL  | Optional                                                          |

Error messages appear under each field, and the form is not submitted while an error is displayed.

## Weather API

Two public Open-Meteo endpoints, no API key:

1. **Geocoding**: `https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=fr&countryCode=MA` returns latitude and longitude.
2. **Forecast**: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,wind_speed_10m,precipitation` returns the current weather.

Interface states handled: **loading**, **success**, **city not found**, **network error**.

## Git workflow and project management

- Atomic commits following the **Conventional Commits** convention (`feat:`, `fix:`, `refactor:`, `docs:`, `style:`)
- Work tracked on a Jira board (sprints: UI and responsive, JavaScript and CRUD, API and persistence)
- Commit history spread over the 5 days of the project

## Author

**Youssef Oudada**: YouCode Safi, CODANOVA A1 2026/2027

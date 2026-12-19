# ServeEase Frontend

React + Vite frontend for the ServeEase local service booking platform.

## Features
- Responsive landing page and service discovery interface
- Service category filters and live search
- Service cards with provider information and sample starting prices
- Booking request form with client-side validation
- Demo confirmation state
- Responsive mobile navigation

## Requirements
- Node.js 18 or later
- npm

## Run locally
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Integration status
This frontend currently uses sample service/provider data in `src/App.jsx`. The booking form demonstrates the flow locally; it does not create a real booking or send data to a server. Connect it to the backend REST APIs when they are available.

## Structure
```text
frontend/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

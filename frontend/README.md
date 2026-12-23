# Predicta – frontend

React + Vite + React Router. Datele sunt deocamdată hardcodate în `src/data/`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

Login demo: orice identificator care începe cu `admin` intră ca administrator, orice altceva ca membru (`andrei.p`). Parola poate fi orice.

## Structură

```
src/
  main.jsx, App.jsx        intrare + toate rutele
  context/AuthContext.jsx  utilizatorul logat și rolul (mock, în localStorage)
  data/                    date hardcodate → de înlocuit cu apeluri la API-ul Go
  hooks/useForm.js         stare formular + validare
  utils/                   formatare, paginare, reguli de validare
  components/              componente refolosite (MarketCard, PriceChart, Pagination, FormField…)
    layout/                Header + footer, layout admin, layout autentificare
    market/                panoul de tranzacționare, comentarii
  pages/                   câte o pagină pe rută
    admin/                 panou, întrebare nouă, utilizatori
  styles/global.css        tot CSS-ul
```

Locurile unde trebuie apelat backend-ul sunt marcate cu comentarii `// Later: ...` care indică endpoint-ul sugerat.

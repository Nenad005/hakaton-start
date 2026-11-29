# Hakaton Start

Početni projekat za radionicu. Potreban je Node.js 24 ili noviji.

- `html-css/` — prostor za prvi HTML i CSS primer.
- `hakaton-react/` — prazan React + Vite projekat, sa četiri SVG ikonice u `public/icons/`.
- `backend/` — Express API za beleške. SQLite baza se automatski kreira pri prvom pokretanju.

## Pokretanje

U jednom terminalu, iz korena repozitorijuma:

```sh
cd backend
npm ci
npm run dev
```

U drugom terminalu, takođe iz korena:

```sh
cd hakaton-react
npm ci
npm run dev
```

Otvori `http://localhost:5173`. API je na `http://localhost:3001/api/notes`.

# Hakaton Start

Početni projekat za radionicu. Potreban je Node.js 24 ili noviji.

- `html-css/` — prostor za prvi HTML i CSS primer.
- `hakaton-react/` — prazan React + Vite projekat, sa četiri SVG ikonice u `public/icons/`.
- `backend/` — Express API za beleške. Pri prvom pokretanju kreira se SQLite baza sa šest probnih beleški.

## Izgled gotove HTML stranice

![FON Beleške: zaglavlje, tri kartice sa beleškama i podnožje](izgled-html-stranice.png)

### Mobilni prikaz

![FON Beleške na telefonu: kartice se ređaju jedna ispod druge](izgled-html-stranice-mobilni.png)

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

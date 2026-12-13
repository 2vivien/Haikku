# 03 — API et studio

## Route `GET /api/avatar`
Paramètres (tous optionnels sauf comportement par défaut) :
| Param | Règle |
|---|---|
| `seed` | string 1–64 car., sinon seed aléatoire non mise en cache |
| `size` | entier 16–1024, défaut 256 |
| `format` | `svg` (défaut) ou `png` |
| `bg`, `body`, `tie` | hex `#RRGGBB` ou `RRGGBB`, sinon 400 |
| `expression`, `pose` | valeur de l'énumération, sinon 400 |
| `tilt` | entier dans la liste autorisée |
Réponses :
- `200` + `Content-Type: image/svg+xml; charset=utf-8` ou `image/png`.
- Avec seed fournie : `Cache-Control: public, max-age=31536000, immutable`. Sans seed : `no-store`.
- `400` JSON `{ "erreur": "..." }` pour toute entrée invalide.
- En-tête `X-Content-Type-Options: nosniff`. CORS ouvert en lecture (`Access-Control-Allow-Origin: *`) pour l'usage `<img>` externe.
- PNG : `runtime = "nodejs"`, import dynamique de `png.ts`, échec propre en 501 si `@resvg/resvg-js` est indisponible.

## Studio (`app/page.tsx`)
- Aperçu en grand + 12 miniatures (seeds voisines) pour comparer.
- Champ seed, bouton **Aléatoire** (🎲), copier l'URL, télécharger SVG/PNG.
- Sélecteurs : fond, corps, cravate (pastilles de palette), expression, pose, inclinaison.
- Toggle « forcer » par partie : décoché = laissé à la seed.
- Zone « Intégration » : snippet `<img>` prêt à copier avec l'URL de production (variable `NEXT_PUBLIC_BASE_URL`).
- Accessibilité : labels, focus visible, `alt` descriptif, navigation clavier.
- Pas de requête réseau pour l'aperçu : le moteur tourne côté client (il est pur).

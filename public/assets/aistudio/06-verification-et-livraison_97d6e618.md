# 06 — Vérification et livraison

## Checklist
- [ ] `npm run build`, `npm run lint`, `npm test` passent.
- [ ] 100 seeds testées visuellement : aucune tête hors cadre, contraste lisible.
- [ ] Les 6 expressions × 3 poses se rendent sans chevauchement.
- [ ] `/api/avatar?seed=x` ouvert dans un `<img>` sur un autre domaine : OK.
- [ ] PNG identique au SVG (comparaison visuelle à 256 px).
- [ ] Studio : aléatoire, surcharges, copie d'URL, téléchargements.
- [ ] Aucune des trois références tracées n'est embarquée dans le dépôt.

## Déploiement (Vercel)
1. Variable `NEXT_PUBLIC_BASE_URL` = URL de production.
2. Vérifier que la route PNG tourne en runtime Node.
3. Contrôler les en-têtes de cache sur la réponse déployée.

## Utilisation dans l'autre projet
```html
<img src="https://mon-app.vercel.app/api/avatar?seed=UTILISATEUR_ID&size=64" alt="Avatar" width="64" height="64" />
```
Recommandation : stocker uniquement la seed (l'ID utilisateur) ; l'avatar se recalcule à l'identique.

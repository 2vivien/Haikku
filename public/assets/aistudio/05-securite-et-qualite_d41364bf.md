# 05 — Sécurité et qualité

## Sécurité (l'endpoint est public)
1. **Injection SVG** : les entrées ne produisent jamais de texte libre dans le SVG. Couleurs validées par `^#[0-9a-fA-F]{6}$`, énumérations par liste blanche.
2. **Déni de service** : `size` borné, PNG limité à 1024 px, seed ≤ 64 car. Ajouter une limitation de débit (en mémoire en v1, Redis plus tard) sur `format=png`.
3. **Cache** : seed fournie = immuable côté CDN, ce qui absorbe la charge.
4. **En-têtes** : `nosniff`, pas de cookies, pas de journalisation de la seed en clair si c'est un email (recommander à l'appelant de hasher l'email côté serveur avant de l'utiliser comme seed).
5. **Dépendances** : `npm audit` propre, versions épinglées.

## Qualité
- Zéro `any`, ESLint strict, `tsc --noEmit` dans la CI.
- Couverture moteur ≥ 90 %.
- Taille d'un SVG généré < 6 Ko.
- Temps de génération < 2 ms (benchmark simple dans les tests).

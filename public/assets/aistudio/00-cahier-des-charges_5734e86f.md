# 00 — Cahier des charges : Mascotte Studio

## Rôle de ce dossier
Ces fichiers sont des **prompts pour agents de code** (Claude Code, Cursor, Kimi). Ils ne contiennent pas le code final : l'agent l'écrit en suivant les règles. Exécuter dans l'ordre 01 → 06.

## Objectif
Un générateur d'avatars façon Snoovatar (Reddit), en Next.js :
1. **Moteur** : un `seed` (pseudo, ID, email hashé) → toujours le même avatar, sans base de données.
2. **API** : `GET /api/avatar?seed=...` renvoie directement une image, utilisable via `<img src="https://mon-app.vercel.app/api/avatar?seed=vivien">` dans un autre projet.
3. **Studio** : page web pour tester, tirer au hasard, régler chaque partie, copier l'URL.

## Mascotte
Petite créature orange (#FF4500 en fond de pastille), grosse tête ovale, **antenne** légèrement tordue, oreilles rondes (pompons), yeux ronds, **cravate**. 6 poses/expressions de départ (planche de référence `pose.jpeg`).

## Références visuelles fournies (3 SVG tracés)
Trois SVG générés par imagetracer.js ont été fournis. Ce sont des **bitmaps vectorisés** (des milliers de chemins bruités, plusieurs centaines de Ko) : **ne jamais les embarquer** dans l'app. On s'en sert uniquement comme **références d'ambiance et de palette** :
| Réf | Dominantes |
|---|---|
| A (382×512) | #B7CD48 vert, #3E3D18 olive foncé, #E5E1DB crème, #D5C8B5 beige, #D990A1 rose |
| B (504×512) | #1A69BA bleu, #9874B1 violet, #403F7D indigo, #349CE1 / #5BB1ED bleus clairs, #EB5991 rose vif |
| C (512×512) | #D71A40 rouge, #BC995B ocre, #07060A noir, #F4D8CC chair, #BB5540 brique |
Ces couleurs alimentent les palettes de fond et de cravate (voir 02).

## Contraintes non négociables
- TypeScript strict, **zéro `any`**.
- Composants ≤ 50 lignes, pages ≤ 120 lignes, un fichier = une responsabilité.
- Moteur en **TypeScript pur** (aucune dépendance de rendu) : il retourne une **chaîne SVG**.
- PNG optionnel via `@resvg/resvg-js` (SVG → PNG en Rust, sans navigateur headless).
- TSDoc en français, README court par dossier de fonctionnalité.
- Sécurité : valider toutes les entrées (seed ≤ 64 car., taille bornée 16–1024, couleurs hex strictes). Aucun contenu utilisateur injecté brut dans le SVG.
- Déterminisme testé : même seed = même sortie, octet pour octet.

## Hors périmètre v1
Authentification, base de données, vêtements/accessoires multiples, animation.

## Critères de réussite
- `npm run build` sans erreur ni warning TypeScript.
- `/api/avatar?seed=a` identique à chaque appel, dans `<img>` d'un autre domaine.
- Studio : bouton aléatoire, réglages par partie, copie d'URL fonctionnelle.

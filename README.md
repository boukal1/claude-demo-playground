# Carnet de missions

![CI](https://github.com/boukal1/claude-demo-playground/actions/workflows/ci.yml/badge.svg)

Petit traqueur de missions — utilisé comme repo de démo pendant la présentation Claude Code.

## Contexte

Ce repo contient **un bug volontaire** et **une fonctionnalité en TODO**, engineered pour la démo live :

- Le bouton "Marquer terminée" dans l'UI ne met rien à jour visuellement. Le test unitaire correspondant échoue.
- Un filtre par statut (toutes / actives / terminées) reste à implémenter — voir le `<!-- TODO -->` dans `src/app/app.html`.

Les conventions du projet sont dans [`CLAUDE.md`](./CLAUDE.md) — Claude Code les lit automatiquement en début de session.

## Démarrage

```bash
npm install
npm start            # http://localhost:4200
npm test -- --watch=false
npm run lint
npm run format
```

## Stack

Angular 21, standalone components, signals, zoneless. Vitest + jsdom pour les tests. GitHub Actions pour le CI.

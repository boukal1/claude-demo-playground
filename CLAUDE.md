# Carnet de missions — conventions

- Angular 21+, standalone components, signals pour l'état, zoneless
- OnPush partout — pas de mutation d'état, toujours retourner de nouveaux objets/arrays
- Tests avec Vitest + jsdom, un `describe` par service/component
- Pas de `any` en TypeScript — types explicites
- Textes en français, identifiants en anglais

# A Christmas magic just for you ✨

An interactive 3D Christmas surprise, built with React, Three.js and Framer Motion. The carols and sound effects are generated in the browser.

- Words, friend's name, the "from" line and the photo: `src/content.js`
- Personal link without editing anything: add `?to=David` to the address
- 3D scene: `src/world/`, music and sounds: `src/audio.js`

```bash
npm install
npm run dev
```

While running `npm run dev`, `?at=tree` jumps to a chapter (`letter`, `gifts`, `tree`, `wish`, `last`).

Every push to `main` is published by `.github/workflows/deploy.yml`. In the repository's Settings, Pages, the source must be "GitHub Actions".

# CRISTIANO 7 · A fan tribute

A standalone, single-page tribute to Cristiano Ronaldo. It follows his club and international career through an animated story, season-by-season goals, a filterable honours timeline, and a visual log. The interactive shot map uses illustrative data.

This fan project has no affiliation with Cristiano Ronaldo, any club, federation, or sponsor.

## Run locally

From this folder, use Node.js and npm:

```sh
npm ci
npm run dev
```

Open http://localhost:5174. Run `npm run build` to build into `dist/` and `npm run preview` to serve the production build locally.

## Project structure

| Path | Contents |
| --- | --- |
| `src/components/` | Page sections, charts, and scroll animations |
| `src/data/ronaldo.js` | Career statistics, honours, and source references |
| `src/data/eras.js` | Career era copy and references |
| `src/data/photos.js` | Photo slots and alternative text |
| `src/three/ballScene.js` | Three.js football scene |
| `public/photos/` | Optional AVIF and WebP photos |

The site uses React, Vite, Tailwind CSS, GSAP, Lenis, and Three.js. Vite checks photo availability when it starts, so restart the dev server after adding photos. Empty slots use the section's built-in fallback.

The npm photo and signature scripts in `scripts/` were inherited from the Messi version and expect the original assets named in those scripts. Running or building the Ronaldo site only needs the existing project files and npm dependencies.

## Credits

- Based on [FerrelHD/leclerc-redline](https://github.com/FerrelHD/leclerc-redline), used with permission. Only source code was imported from the base.
- Big Shoulders Display, Archivo, and JetBrains Mono are self-hosted through Fontsource under the SIL Open Font License 1.1.
- Career data references are listed in the site's Sources section.

## License

A project license has not been set.

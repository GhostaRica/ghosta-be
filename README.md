# ghosta.be

The portfolio site of Roland Moons, at [ghosta.be](https://www.ghosta.be). Built with Vue 3, TypeScript and Vite, with plain CSS.

## Development

```sh
npm install
npm run dev       # dev server with live reload
npm run build     # type-check, then write the static site to dist/
npm run preview   # serve dist/ locally
```

## Where things are

- `src/data/projects.ts`: all project content, in English and Dutch side by side. Add an entry here and its card, page and filter appear by themselves.
- `src/i18n/en.ts` and `src/i18n/nl.ts`: the rest of the site's text. TypeScript complains when the Dutch file misses something.
- `src/assets/covers/`: project covers, 900 x 563. `src/assets/screenshots/`: screenshots shown on a project page.
- `src/pages/`: one component per page. Routes are in `src/router.ts`.
- `src/styles/main.css`: colours, fonts and shared classes. Other styles sit in the component that uses them.

## Languages

English pages live at `/en/`, Dutch ones at `/nl/`. The NL/EN link in the header swaps between them and remembers the choice. An address without a language, like `/`, goes to the remembered language, or to Dutch when the browser is set to Dutch, and English otherwise.

## Hosting

`npm run build` writes every page as its own HTML file, so any static web server can host `dist/`. With nginx:

```nginx
location / {
    try_files $uri $uri/index.html =404;
}
error_page 404 /404.html;


## Credits

Snek art by [EN_Suey](https://x.com/EN_Suey).

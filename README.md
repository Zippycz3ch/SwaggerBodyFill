# React Web app for filling example swagger bodies

Live on [GitHub Pages](https://zippycz3ch.github.io/SwaggerBodyFill/).

The page opens with a random request body and its generated examples already filled in.

To build for GitHub Pages:

```sh
npm ci --legacy-peer-deps
PUBLIC_URL=/SwaggerBodyFill GENERATE_SOURCEMAP=false npm run build
```

Publish the contents of `build/` at the root of the `gh-pages` branch, with a `.nojekyll` file at the root.

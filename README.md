# React Web app for filling example swagger bodies

Hosted on GitHub Pages at [sbf.goto42.cz](https://sbf.goto42.cz/).

The page opens with a random request body and its generated examples already filled in.

To build for GitHub Pages:

```sh
npm ci --legacy-peer-deps
PUBLIC_URL=/ GENERATE_SOURCEMAP=false npm run build
```

Publish the contents of `build/` at the root of the `gh-pages` branch. Keep `.nojekyll` and the `CNAME` file containing `sbf.goto42.cz` at the branch root.

In Cloudflare DNS for `goto42.cz`, add a **DNS only** CNAME for `sbf` pointing to `zippycz3ch.github.io` (no repository path). Once GitHub Pages provisions the certificate, enable **Enforce HTTPS** in the repository's Pages settings.
